import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  UserIcon,
  UsersIcon,
  GlobeHemisphereEastIcon,
  DotsThreeVerticalIcon,
  PencilSimpleLineIcon,
  TrashSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { formattedDateTime, readFileUrl } from "@/modules/common/utils";
import { TEMPLATE_TYPE_LABELS } from "@/modules/tenders/shared/constants";
import { useDeleteTenderTemplate } from "@modules/tenders/publish-tender/hooks";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";

function DeleteDialog({ open, onOpenChange, templateId }) {
  const { deleteTemplate, loading } = useDeleteTenderTemplate();

  if (!templateId) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="text-destructive bg-destructive/10">
            <TrashIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Баталгаажуулах</AlertDialogTitle>
          <AlertDialogDescription>
            Та мэдээлэл устгах гэж байна. Сэргээх боломжгүй тул анхаарна уу.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            Үгүй
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              deleteTemplate({ variables: { templateId } });
            }}
            disabled={loading}
          >
            {loading ? "Устгаж байна..." : "Устгах"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function ActionButton({ row }) {
  const [open, setOpen] = React.useState(false);
  const { _id } = row.original;

  const navigate = useNavigate();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0"
            onClick={(e) => {
              console.log("clicked", e);
              e.stopPropagation();
            }}
          >
            <span className="sr-only">Open menu</span>
            <DotsThreeVerticalIcon className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/tenders/template/edit/${_id}`);
            }}
          >
            <PencilSimpleLineIcon />
            Засах
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
          >
            <TrashSimpleIcon />
            Устгах
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteDialog open={open} onOpenChange={setOpen} templateId={_id} />
    </>
  );
}

export const Renderers = {
  id: ({ row, table }) => {
    const { pageIndex, pageSize } = table.getState().pagination;
    return pageIndex * pageSize + row.index + 1;
  },

  createdBy: ({ row }) => {
    const { lastName, firstName, profilePicture } = row.getValue("createdBy");
    const fullName = `${lastName[0]}. ${firstName}`;

    const profilePictureUrl = profilePicture ? readFileUrl(profilePicture) : "";

    return (
      <div className="flex items-center gap-2">
        <Avatar size="sm">
          <AvatarImage src={profilePictureUrl} alt={fullName} />
          <AvatarFallback>
            <UserIcon />
          </AvatarFallback>
        </Avatar>
        {fullName}
      </div>
    );
  },

  createdAt: ({ row }) => {
    const date = row.getValue("createdAt");
    return formattedDateTime(date);
  },

  templateType: ({ row }) => {
    const templateType = row.getValue("templateType");

    const badgeStyles = {
      group: "bg-fuchsia-50 border-fuchsia-100 text-fuchsia-600",
      internal: "bg-teal-50 border-teal-100 text-teal-600",
    };

    const badgeIcon = {
      group: <GlobeHemisphereEastIcon size={16} />,
      internal: <UsersIcon size={16} />,
    };

    return (
      <Badge className={badgeStyles[templateType]}>
        <div className="flex items-center gap-1">
          {badgeIcon[templateType]}
          {TEMPLATE_TYPE_LABELS[templateType]}
        </div>
      </Badge>
    );
  },

  category: ({ row }) => {
    const category = row.getValue("category");
    return <Badge variant="secondary">{category?.name}</Badge>;
  },

  action: ({ row }) => {
    return <ActionButton row={row} />;
  },
};
