import { gql, useMutation } from "@apollo/client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { FileTextIcon } from "@phosphor-icons/react/dist/ssr";
import { InfoIcon } from "@phosphor-icons/react";
import { transformFormToPayload } from "@/modules/tenders/create-tender/components/form";
import { Spinner } from "@/components/ui/spinner";
import { useParams } from "react-router-dom";
import { GET_TOTAL_TENDER_DRAFTS } from "../../graphql/queries";
import { GET_TENDER_DRAFT } from "@/modules/tenders/graphql/queries";

const CREATE_TENDER_DRAFT = gql`
  mutation CreateTenderDraft($input: CreateTenderDraftInput!, $draftId: ID) {
    createTenderDraft(input: $input, draftId: $draftId) {
      _id
      title
      procurementMethod
      createdAt
      createdBy {
        _id
        firstName
        lastName
        profilePicture
        __typename
      }
      __typename
    }
  }
`;

export default function CreateTenderDraftButton({ form }) {
  const { draftId } = useParams();

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const buildPayload = () => {
    const { showRfq, rfqType, rfq, ...cleanFormValues } = form.getFieldsValue();
    const payload = transformFormToPayload(cleanFormValues);

    if (showRfq) {
      payload.rfq = {
        type: rfqType,
        products: rfq,
      };
    }

    return payload;
  };

  const [createTenderDraft, { loading }] = useMutation(CREATE_TENDER_DRAFT, {
    update: (cache, { data }) => {
      const newDraft = data?.createTenderDraft;

      cache.modify({
        fields: {
          tenderDrafts(existing) {
            if (!existing) return existing;

            const newDraftRef = cache.writeFragment({
              data: newDraft,
              fragment: gql`
                fragment NewTenderDraft on TenderDraft {
                  _id
                  title
                  procurementMethod
                  createdAt
                  createdBy {
                    _id
                    firstName
                    lastName
                    profilePicture
                    __typename
                  }
                  __typename
                }
              `,
            });

            // EDIT: replace existing
            if (draftId) {
              return {
                ...existing,
                results: existing.results.map((draft) =>
                  draft._id === newDraft._id ? newDraftRef : draft,
                ),
              };
            }
            // CREATE: prepend new
            return {
              ...existing,
              pagination: {
                ...existing.pagination,
                total: existing.pagination.total + 1,
              },
              results: [newDraftRef, ...existing.results],
            };
          },
        },
      });
    },
    refetchQueries: [GET_TOTAL_TENDER_DRAFTS, GET_TENDER_DRAFT],
  });

  const handleSubmit = () => {
    const payload = buildPayload();
    createTenderDraft({
      variables: {
        input: {
          tenderData: payload,
        },
        draftId,
      },
      onCompleted: () => {
        setOpen(false);
        toast.success("Зар ноорог болгож хадгалагдлаа", {
          position: "bottom-center",
        });
        navigate("/tenders/publish");
      },
      onError: (error) => {
        toast.error("Зар ноорог болгож хадгалагдсангүй", {
          description: error.message,
        });
      },
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline">
          <FileTextIcon data-icon="inline-start" />
          Ноорог
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <InfoIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Баталгаажуулах</AlertDialogTitle>
          <AlertDialogDescription>
            Зарыг ноорог болгож хадгалах уу?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>

          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? (
              <>
                <Spinner data-icon="inline-start" disabled />
                Хадгалж байна...
              </>
            ) : (
              "Тийм"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
