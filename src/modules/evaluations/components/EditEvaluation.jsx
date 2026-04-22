import {
  Button,
  Popover,
  Input,
  Modal,
  Alert as AntAlert,
  Tooltip,
  Card,
} from "antd";
import { EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client";
import { useState } from "react";
import { EVALUATION_DETAIL } from "../graphql/queries";
import { Alert, Loading } from "../../common/components";
import { formattedDateTime } from "../../common/utils";
import { mutations } from "../graphql";
import Evaluation from "./Evaluation";
import { useAppContext } from "@/app/providers/AppProvider";

export const Component = () => {
  const { id } = useParams();
  const [open, setOpen] = useState(false);
  const toggleModal = () => {
    setOpen(!open);
  };

  const { data, loading } = useQuery(EVALUATION_DETAIL, {
    variables: {
      _id: id,
    },
  });

  const navigate = useNavigate();

  const [confirmMutation] = useMutation(mutations.CONFIRM_EVALUATION, {
    variables: {
      _id: id,
    },

    update: (cache, { data }) => {
      cache.evict(cache.identify(data.confirmEvaluation));
    },
    onCompleted: () => {
      navigate("/evaluations");
    },
  });

  const [deleteMutation] = useMutation(mutations.DELETE_EVALUATION, {
    variables: {
      _id: id,
    },

    update: (cache, { data }) => {
      cache.evict(cache.identify(data.deleteEvaluation));
    },
    onCompleted: () => {
      navigate("/evaluations");
    },
  });

  const [isEditing, setIsEditing] = useState(false);
  const { currentUser } = useAppContext();

  if (loading) {
    return <Loading />;
  }

  const {
    createdUser,
    description,
    status,
    rejectReason,
    checkedAt,
    checkedUser,
  } = data.evaluationDetail;

  const statusDict = {
    pending: "Хүлээгдэж буй",
    rejected: "Буцаасан",
    confirmed: "Баталгаажсан",
  };

  const canEdit =
    currentUser.role !== "user" || currentUser._id === createdUser._id;

  return (
    <section>
      <Card>
        <div className="flex items-center justify-between">
          <span className="flex gap-2">
            <Link
              className="text-base font-semibold text-black"
              to="/evaluations"
            >
              Нийлүүлэгчийн үнэлгээ
            </Link>
            <span className="rounded-xl bg-[#F8D9D9] px-4 py-1 text-[#EE0E0E]">
              {statusDict[status]}
            </span>
          </span>
          <div className="flex gap-2">
            {canEdit && (
              <PopoverBtn
                title="Устгах"
                description="Та нийлүүлэгчийн үнэлгээ устгахдаа итгэлтэй байна уу"
                type="danger"
                mutation={deleteMutation}
              >
                <Button
                  type="primary"
                  danger
                  size="small"
                  className="border-none"
                >
                  Устгах
                </Button>
              </PopoverBtn>
            )}

            {currentUser.role !== "user" && (
              <Button
                onClick={toggleModal}
                size="small"
                className="border-none bg-[#D9D9D9]"
              >
                Буцаах
              </Button>
            )}

            {currentUser.role !== "user" && (
              <PopoverBtn
                title="Батлах"
                description="Та нийлүүлэгчийн үнэлгээ батлахдаа итгэлтэй байна уу "
                type="confirm"
                mutation={confirmMutation}
              >
                <Button
                  className="border-none bg-green-500 text-white"
                  size="small"
                >
                  Батлах
                </Button>
              </PopoverBtn>
            )}
          </div>
        </div>
        {rejectReason ? (
          <div className="mb-4 flex flex-col gap-2">
            <span>
              Буцаасан: {formattedDateTime(checkedAt)} {checkedUser.email}{" "}
            </span>
            <AntAlert
              type="error"
              icon={<ExclamationCircleOutlined className="mr-4" />}
              showIcon
              message={
                <div
                  dangerouslySetInnerHTML={{
                    __html: rejectReason,
                  }}
                />
              }
            />
          </div>
        ) : null}

        <Evaluation evaluation={data?.evaluationDetail} />
        {!isEditing ? (
          <div className="flex justify-end">
            {canEdit && (
              <Tooltip title="Засах" className="self-end">
                <EditOutlined
                  onClick={() => setIsEditing(!isEditing)}
                  className="cursor-pointer text-xl text-secondary-blue"
                />
              </Tooltip>
            )}
          </div>
        ) : (
          <CustomTextArea
            description={description}
            setIsEditing={setIsEditing}
          />
        )}

        <ModalReject open={open} toggleModal={toggleModal} />
      </Card>
    </section>
  );
};

const CustomTextArea = ({ description, setIsEditing }) => {
  const [text, setText] = useState(description);
  const { id } = useParams();

  const [editMutation] = useMutation(mutations.EDIT_EVALUATION, {
    update(cache) {
      cache.modify({
        fields: {
          evaluationDetail() {},
        },
      });
    },
  });

  const handleKeyDown = (e) => {
    if (e.shiftKey && e.key === "Enter") {
      e.preventDefault();
      setText((prevValue) => {
        const selectionStart = e.target.selectionStart;
        const firstPart = prevValue?.slice(0, selectionStart) || "";
        const secondPart = prevValue?.slice(selectionStart) || "";
        const newValue = firstPart + "\n" + secondPart;
        setTimeout(() => {
          e.target.selectionStart = selectionStart + 1;
          e.target.selectionEnd = selectionStart + 1;
        }, 0);
        return newValue;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();

      const filtered = Object.values(text)
        .filter((char, index) => {
          const consecutiveNewLines =
            char === "\n" &&
            text[index + 1] === "\n" &&
            text[index + 2] === "\n";
          return !consecutiveNewLines;
        })
        .join("");

      editMutation({
        variables: {
          _id: id,
          description: filtered,
        },
      }).then(() => {
        setIsEditing(false);
        Alert.success("Амжилттай");
      });
    } else if (e.key === "Escape") {
      setIsEditing(false);
    }
  };

  return (
    <Input.TextArea
      className="w-full rounded-md border p-2"
      autoSize={true}
      value={text}
      placeholder="Энд бичнэ үү..."
      onChange={(e) => setText(e.target.value)}
      onKeyDown={handleKeyDown}
    />
  );
};

const PopoverBtn = ({ title, description, type, children, mutation }) => {
  const [popVisible, setPopVisible] = useState(false);
  const hide = () => {
    setPopVisible(false);
  };

  const handleOpenChange = (visible) => {
    setPopVisible(visible);
  };
  const textColor = type === "danger" ? "text-red-500" : "text-green-500";

  const handleOk = () => {
    mutation()
      .then(() => {
        Alert.success("Амжилттай");
      })
      .catch((err) => {
        Alert.error(err.message);
      })
      .finally(() => {
        hide();
      });
  };
  return (
    <Popover
      content={
        <div>
          <span className={`block font-bold ${textColor}`}>{title}</span>
          <span className="block">{description}</span>
          <div className="mt-2 flex justify-end gap-4">
            <Button size="small" onClick={hide}>
              Үгүй
            </Button>
            <Button
              size="small"
              className="bg-green-500 text-white"
              onClick={handleOk}
            >
              Тийм
            </Button>
          </div>
        </div>
      }
      trigger="click"
      open={popVisible}
      onOpenChange={handleOpenChange}
    >
      {children}
    </Popover>
  );
};

const ModalReject = ({ open, toggleModal }) => {
  const { id } = useParams();
  const [reason, setReason] = useState(null);
  const [rejectMutation] = useMutation(mutations.REJECT_EVALUATION, {
    update: (cache, { data }) => {
      cache.evict(cache.identify(data.rejectEvaluation));
    },
  });

  const handleOk = () => {
    rejectMutation({
      variables: {
        _id: id,
        reason,
      },
    })
      .then(() => {
        Alert.success("Амжилттай буцаагдлаа");
      })
      .catch((err) => {
        Alert.error(err.message);
      })
      .finally(() => {
        toggleModal();
      });
  };
  return (
    <Modal
      open={open}
      closable={false}
      onCancel={toggleModal}
      cancelText="Болих"
      okText="Батлах"
      onOk={handleOk}
    >
      <textarea
        className="font-manrope h-32 w-full rounded-lg border p-4 outline-none"
        placeholder="Та буцаах тайлбараа оруулна уу"
        onChange={(e) => setReason(e.target.value)}
      />
    </Modal>
  );
};
