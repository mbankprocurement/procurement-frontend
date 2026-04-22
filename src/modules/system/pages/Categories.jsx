import { useState, useReducer } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import {
  Button,
  Card,
  Modal,
  Select,
  Table,
  Radio,
  Input,
  Form,
  message,
  Switch,
  Skeleton,
  Tabs,
  Badge,
} from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import { queries, mutations } from "../graphql";
import { Loading, Search } from "../../common/components";
import { useAppContext } from "@/app/providers/AppProvider";

export const options = [
  {
    label: "Ангилал",
    value: "category",
  },
  {
    label: "Дэд ангилал",
    value: "subCategory",
  },
];

const { Item } = Form;
const { Group } = Radio;

export const Component = () => {
  const { data: { categoriesCount } = {}, loading } = useQuery(
    queries.CATEGORIES_COUNT,
  );

  if (loading) {
    return <Loading />;
  }

  const { totalCategoriesCount, totalSubCategoriesCount } = categoriesCount;

  const totalCount = totalCategoriesCount + totalSubCategoriesCount;

  const tabBarStyle = {
    paddingLeft: "50px",
    paddingRight: "50px",
    marginBottom: "0px",
  };

  const items = [
    {
      label: (
        <div className="flex items-center gap-2">
          Ангилал
          <Badge count={totalCount} color="#1677ff" overflowCount={1000} />
        </div>
      ),
      key: 0,
      children: <CategoriesList />,
    },
    {
      label: (
        <div className="flex items-center gap-2">
          Ангилал
          <Badge count={totalCount} color="#1677ff" overflowCount={1000} />
        </div>
      ),
      key: 1,
      children: <div>aa</div>,
    },
  ];

  return <Tabs defaultActiveKey={0} items={items} tabBarStyle={tabBarStyle} />;
};

const reducer = (state, { payload, type }) => {
  switch (type) {
    case "SET_PARENT_ID":
      return Object.assign({}, state, {
        parentId: payload,
      });
    case "SET_CATEGORY_ID":
      return Object.assign({}, state, {
        id: payload,
      });
    case "SET_CATEGORY_NAME":
      return Object.assign({}, state, {
        name: payload,
      });
    case "SET_IS_ACTIVE":
      return Object.assign({}, state, {
        isActive: payload,
      });
    case "SET_CATEGORY_TYPE":
      return Object.assign({}, state, {
        type: payload,
      });
    case "SET_IS_EDITING":
      return Object.assign({}, state, {
        isEditing: payload,
      });
    case "RESET_STATES":
      return Object.assign(
        {},
        {
          type: "category",
        },
      );
    default:
      return state;
  }
};

export default function CategoriesList() {
  const [state, dispatch] = useReducer(reducer, {
    type: "category",
    isEditing: true,
  });

  const [searchParams] = useSearchParams();
  const { currentUser } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedRowKeys, setExpandedRowKeys] = useState([]);

  const toggleModal = () => setIsModalOpen((prev) => !prev);
  const isSuperAdmin = currentUser.role === "superadmin";

  const { data, loading } = useQuery(queries.CATEGORIES, {
    variables: {
      search: searchParams.get("search")?.trim(),
    },
  });

  if (loading) return <Skeleton />;

  let parentCategoriesMap = data.categories.map(
    ({ parentId, _id, parentName, name }) => ({
      value: parentId ?? _id,
      label: parentName ?? name,
    }),
  );

  function dispatchEachCategory(types) {
    if (types.length === 0) return;
    const { type, payload } = types[0];
    dispatch({ type, payload });
    types = types.slice(1);
    dispatchEachCategory(types);
  }

  const columns = [
    {
      title: "Код",
      render: ({ code }) => code,
    },
    {
      title: "Ангилал",
      render: ({ children, _id, name, parentId, isActive }) => {
        return (
          <div>
            <span
              className="cursor-pointer"
              onClick={() => {
                if (!isSuperAdmin) return;
                dispatchEachCategory([
                  {
                    type: "SET_PARENT_ID",
                    payload: parentId,
                  },
                  {
                    type: "SET_CATEGORY_ID",
                    payload: _id,
                  },
                  {
                    type: "SET_CATEGORY_NAME",
                    payload: name,
                  },
                  {
                    type: "SET_CATEGORY_TYPE",
                    payload: children ? "category" : "subCategory",
                  },
                  {
                    type: "SET_IS_ACTIVE",
                    payload: isActive,
                  },
                  {
                    type: "SET_IS_EDITING",
                    payload: true,
                  },
                ]);
                toggleModal();
              }}
            >
              {name}
            </span>
          </div>
        );
      },
    },
    {
      title: "",
      render: ({ children }) => {
        const isParentRow = children?.length > 0;
        return isParentRow && children.length;
      },
    },
    {
      title: "Төлөв",
      render: ({ isActive }) => {
        const cns = isActive
          ? ["bg-green-100", "bg-green-400", "text-green-700"]
          : ["bg-slate-100", "bg-slate-400", "text-slate-700"];
        return (
          <div className="flex items-center gap-2">
            <div
              className={`flex h-4 w-4 items-center justify-center rounded-full ${cns[0]}`}
            >
              <div
                className={`flex  h-2 w-2 items-center justify-center rounded-full ${cns[1]}`}
              ></div>
            </div>
            <p className={`${cns[2]}`}>{isActive ? "Идэвхтэй" : "Идэвхгүй"} </p>
          </div>
        );
      },
    },
    {
      title: "Сүүлд өөрчилсөн",
      render: ({ updatedUserEmail, updatedDate }) => (
        <div className="flex flex-col">
          {isSuperAdmin && <span>{updatedUserEmail}</span>}
          <span className="text-slate-400">
            {dayjs(updatedDate).format("YYYY-MM-DD HH:mm")}
          </span>
        </div>
      ),
    },
  ];

  function handleOnRowClick(children, _id) {
    if (!children) return;
    if (expandedRowKeys.includes(_id)) {
      setExpandedRowKeys((prev) => prev.filter((key) => key !== _id));
    } else {
      setExpandedRowKeys((prev) => [...prev, _id]);
    }
  }

  return (
    <div className="mx-[50px] my-4">
      <Card>
        <div className="flex justify-between ">
          <Search placeholder="Кодоор эсвэл нэрээр хайна уу." />
          {isSuperAdmin && (
            <Button
              icon={<PlusCircleOutlined />}
              type="primary"
              onClick={() => {
                dispatch({
                  type: "SET_IS_EDITING",
                  payload: false,
                });
                toggleModal();
              }}
            >
              Ангилал нэмэх
            </Button>
          )}
        </div>
      </Card>

      <div className="h-6" />
      <Table
        columns={columns}
        dataSource={data.categories}
        rowKey={({ _id }) => _id}
        rowClassName={({ _id }) => {
          const activeClassName = expandedRowKeys.includes(_id)
            ? "bg-[#e5e7eb] "
            : "";
          return `${activeClassName} `;
        }}
        pagination={false}
        indentSize={100}
        onRow={({ _id, children }) => ({
          onClick: () => handleOnRowClick(children, _id),
        })}
        expandable={{
          expandedRowKeys,
          expandIcon: () => null,
        }}
      />
      <RenderModal
        open={isModalOpen}
        setOpen={setIsModalOpen}
        categoryMap={parentCategoriesMap}
        state={state}
        dispatch={dispatch}
      />
    </div>
  );
}

function RenderModal({ open, setOpen, categoryMap, state = {}, dispatch }) {
  const { type, id, parentId, name, isActive, isEditing } = state;
  const [addCategory] = useMutation(mutations.ADD_CATEGORIES, {
    variables: {
      name,
      isActive,
      parentId: id,
    },
    onCompleted: () => toggleModal(),
    update: (cache, payload) =>
      cache.evict(cache.identify(payload.data.addCategory)),
  });
  const [editCategory] = useMutation(mutations.EDIT_CATEGORY, {
    variables: {
      name,
      isActive,
      categoryId: id,
      parentId,
    },
    onCompleted: () => toggleModal(),
    update: (cache, payload) =>
      cache.evict(cache.identify(payload.data.editCategory)),
  });

  function handleModalMutation() {
    if (isEditing) {
      return editCategory();
    } else {
      return addCategory();
    }
  }

  const isSubCategory = type === "subCategory";
  const parentCategoryName = categoryMap.find(
    ({ value }) => value === parentId,
  )?.label;
  const title = isEditing ? "Ангилал засах" : "Ангилал нэмэх";

  const radioOptions = {
    optionType: "button",
    buttonStyle: "solid",
    options,
    defaultValue: "category",
    value: state.type,
    onChange: (e) =>
      dispatch({
        type: "SET_CATEGORY_TYPE",
        payload: e.target.value,
      }),
  };

  function toggleModal() {
    setOpen((prev) => {
      if (prev) {
        dispatch({
          type: "RESET_STATES",
        });
      }
      return !prev;
    });
  }

  return (
    <Modal
      title={title}
      open={open}
      onOk={() =>
        handleModalMutation()
          .then(() => message.success("Амжилттай хадгаллаа"))
          .catch(() => message.error("Амжилтгүй боллоо"))
      }
      onCancel={() => toggleModal()}
      okText="Хадгалах"
      cancelText="Болих"
    >
      <div>
        {isEditing ? (
          <Group buttonStyle="solid" value={type}>
            <Radio.Button
              value="category"
              className={`cursor-not-allowed ${
                !isSubCategory
                  ? "bg-[#1677ff] hover:text-white "
                  : "hover:text-inherit"
              }`}
            >
              Ангилал
            </Radio.Button>
            <Radio.Button
              value="subCategory"
              className={`cursor-not-allowed ${
                isSubCategory
                  ? "bg-[#1677ff] hover:text-white "
                  : "bg-inherit hover:text-inherit"
              }`}
            >
              Дэд ангилал
            </Radio.Button>
          </Group>
        ) : (
          <Group {...radioOptions} />
        )}
        <div className="mt-6" />
        <Form layout="vertical">
          {isSubCategory && !isEditing && (
            <Item label="Ангилал сонгох:">
              <Select
                options={categoryMap}
                value={id}
                onChange={(value) =>
                  dispatch({
                    type: "SET_CATEGORY_ID",
                    payload: value,
                  })
                }
              />
            </Item>
          )}
          {isEditing && isSubCategory && (
            <Item label="Үндсэн ангилал:">
              <Input value={parentCategoryName} disabled />
            </Item>
          )}
          <Item label={`${isSubCategory ? "Дэд ангиллын нэр:" : "Нэр:"} `}>
            <Input
              placeholder="Ангиллын нэр бичнэ үү"
              value={name}
              onChange={(e) =>
                dispatch({
                  type: "SET_CATEGORY_NAME",
                  payload: e.target.value,
                })
              }
            />
          </Item>
          <div className="flex flex-1 items-center">
            <Item valuePropName="checked" noStyle>
              <Switch
                checked={isActive}
                defaultChecked={isActive}
                onChange={(value) => {
                  dispatch({
                    type: "SET_IS_ACTIVE",
                    payload: value,
                  });
                }}
              />
            </Item>
            <div className="ml-2 flex items-center">
              <span className="text-primary-dark text-sm font-medium">
                Идэвхтэй
              </span>
            </div>
          </div>
        </Form>
      </div>
    </Modal>
  );
}
