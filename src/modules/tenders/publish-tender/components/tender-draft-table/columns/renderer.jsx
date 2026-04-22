import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { formattedDateTime, readFileUrl } from "@/modules/common/utils";
import { PROCUREMENT_METHOD_LABELS } from "@/modules/tenders/shared/constants";

import { TrashIcon, UserIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

function DeleteButton({ loading, handleDelete }) {
  return (
    <Button
      variant="ghost"
      className="cursor-pointer"
      size="icon"
      disabled={loading}
      onClick={(e) => {
        e.stopPropagation();
        handleDelete();
      }}
    >
      <TrashIcon />
    </Button>
  );
}

export const Renderers = {
  id: ({ row, table }) => {
    const { pageIndex, pageSize } = table.getState().pagination;
    return pageIndex * pageSize + row.index + 1;
  },

  title: ({ row }) => {
    const title = row.getValue("title");

    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="block truncate">{title}</span>
        </TooltipTrigger>
        <TooltipContent>{title}</TooltipContent>
      </Tooltip>
    );
  },

  procurementMethod: ({ row }) => {
    const procurementMethod = row.getValue("procurementMethod");

    const badgeStyles = {
      tender: "bg-violet-50 border-violet-100 text-violet-600",
      rfq: "bg-rose-50 border-rose-100 text-rose-600",
    };

    return (
      <Badge className={badgeStyles[procurementMethod]}>
        <div className="flex items-center gap-1">
          {PROCUREMENT_METHOD_LABELS[procurementMethod]}
        </div>
      </Badge>
    );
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

  delete: ({ row }, { deleteAction }) => {
    const { _id: draftId } = row.original;
    const { handleDelete, loading } = deleteAction;

    return (
      <DeleteButton
        handleDelete={() => handleDelete(draftId)}
        loading={loading}
      />
    );
  },
};
