import * as React from "react";
import { useMutation, gql, useQuery } from "@apollo/client";
import { Loading } from "@/modules/common/components";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GET_TENDER_TEMPLATES } from "../../publish-tender/graphql/queries";

const CREATE_TENDER_TEMPLATE = gql`
  mutation CreateTenderTemplate($input: CreateTenderTemplateInput!) {
    createTenderTemplate(input: $input) {
      _id
    }
  }
`;

const GET_PARENT_CATEGORIES = gql`
  query GetParentCategories {
    parentCategories {
      _id
      name
      code
    }
  }
`;

const TEMPLATE_TYPE_OPTIONS = [
  {
    value: "internal",
    title: "Дотоод",
    description: "Компанийн бүх хэрэглэгчдэд харагдана.",
  },
  {
    value: "group",
    title: "Групп",
    description: "Групп-н бүх хэрэглэгчдэд нээлттэй, хэн ч харах боломжтой.",
  },
];

export function CategorySelect({ value, onChange }) {
  const { data, loading: categoriesLoading } = useQuery(GET_PARENT_CATEGORIES);

  return (
    <Select value={value} onValueChange={onChange} disabled={categoriesLoading}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Сонгох" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {data?.parentCategories?.map((category) => (
            <SelectItem key={category._id} value={category._id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function useCreateTenderTemplate() {
  const [createTenderTemplate, { loading, error }] = useMutation(
    CREATE_TENDER_TEMPLATE,
    {
      refetchQueries: [GET_TENDER_TEMPLATES],
      awaitRefetchQueries: true,
    },
  );

  return {
    createTenderTemplate,
    loading,
    error,
  };
}

export function TemplateSaveDialog({
  open,
  onOpenChange,
  formValues,
  onSuccess,
  loading,
  defaultValues,
}) {
  const [templateName, setTemplateName] = React.useState("");
  const [templateType, setTemplateType] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [errors, setErrors] = React.useState({});

  React.useEffect(() => {
    if (open) {
      setTemplateName(defaultValues?.templateName || "");
      setTemplateType(defaultValues?.templateType || "");
      setCategory(defaultValues?.category?._id || "");
      setErrors({});
    }
  }, [open, defaultValues]);

  const handleConfirm = async () => {
    const newErrors = {};
    if (!templateName.trim())
      newErrors.templateName = "Загварын нэр оруулна уу!";
    if (!category) newErrors.category = "Загварын ангилал сонгоно уу!";
    if (!templateType) newErrors.templateType = "Загварын төрөл сонгоно уу!";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await onSuccess({
        tenderData: formValues.tenderData,
        templateName,
        templateType,
        category,
      });
      onOpenChange(false);
    } catch (error) {
      console.log(error);
      toast.error("Загвар хадгалах үйлдэл амжилтгүй боллоо", {
        position: "bottom-center",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="min-w-[530px] p-0">
        <DialogHeader className="border-b p-3">
          <DialogTitle>Загвар</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 px-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="templateName">
              Загварын нэр <span className="text-destructive">*</span>
            </Label>
            <Input
              id="templateName"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Загварын нэр оруулна уу"
              className={errors.templateName ? "border-destructive" : ""}
            />
            {errors.templateName && (
              <span className="text-destructive text-sm">
                {errors.templateName}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Label>
              Загварын ангилал <span className="text-destructive">*</span>
            </Label>
            <CategorySelect
              value={category}
              onChange={(value) => {
                setCategory(value);
                setErrors((prev) => ({ ...prev, category: undefined }));
              }}
            />
            {errors.category && (
              <span className="text-destructive text-sm">
                {errors.category}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Label>
              Загварын төрөл <span className="text-destructive">*</span>
            </Label>
            <div className="flex flex-col gap-3">
              {TEMPLATE_TYPE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border p-3"
                >
                  <Checkbox
                    checked={templateType === option.value}
                    onCheckedChange={() => {
                      setTemplateType(
                        templateType === option.value ? "" : option.value,
                      );
                      setErrors((prev) => ({
                        ...prev,
                        templateType: undefined,
                      }));
                    }}
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">{option.title}</span>
                    <span className="text-muted-foreground text-sm">
                      {option.description}
                    </span>
                  </div>
                </label>
              ))}
            </div>
            {errors.templateType && (
              <span className="text-destructive text-sm">
                {errors.templateType}
              </span>
            )}
          </div>
        </div>

        <DialogFooter className="m-0 p-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Цуцлах
          </Button>
          <Button onClick={handleConfirm} disabled={loading}>
            {loading ? <Loading size="sm" /> : "Хадгалах"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
