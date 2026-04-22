import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useMutation, useQuery } from "@apollo/client";
import dayjs from "dayjs";
import { App } from "antd";
import { USER_REQUEST_TO_CHANGE_EMAIL } from "@/modules/auth/graphql/mutations";
import { CHECK_REQUEST_TO_CHANGE_EMAIL_TOKEN } from "@/modules/auth/graphql/queries";
import { USER_CHANGE_PASSWORD } from "@/modules/layout/graphql/mutations";

const SUPPLIER_FORBIDDEN_ROUTES = [
  "/tenders",
  "/publish",
  "/companies",
  "/evaluations",
  "/partnership-card",
  "/settings",
  "/mail-deliveries",
  "/categories",
  "/reports",
];

const BUYER_FORBIDDEN_ROUTES = [
  "/supplier-dashboard",
  "/supplier-tenders",
  "/my-info",
];

export const useIdleTimeout = ({ onIdle, timeout = 5000 }) => {
  const onIdleRef = useRef(onIdle);

  useEffect(() => {
    onIdleRef.current = onIdle;
  }, [onIdle]);

  useEffect(() => {
    let timeoutId;

    const handleTimeout = () => {
      onIdleRef.current();
    };

    const resetTimeout = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleTimeout, timeout);
    };

    const events = ["click", "mousemove", "keypress", "scroll"];
    events.forEach((event) => document.addEventListener(event, resetTimeout));

    timeoutId = setTimeout(handleTimeout, timeout);

    return () => {
      clearTimeout(timeoutId);
      events.forEach((event) =>
        document.removeEventListener(event, resetTimeout),
      );
    };
  }, [timeout]);
};

export const useCheckPermission = ({ isSupplier }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isForbidden = (() => {
    const forbiddenRoutes = isSupplier
      ? SUPPLIER_FORBIDDEN_ROUTES
      : BUYER_FORBIDDEN_ROUTES;

    return forbiddenRoutes.some(
      (route) => pathname === route || pathname.startsWith(route),
    );
  })();

  useEffect(() => {
    if (isForbidden) {
      navigate("/permission-denied", { replace: true });
    }
  }, [isForbidden, navigate]);
};

export function useEmailChangeMutation() {
  const [mutation, { loading }] = useMutation(USER_REQUEST_TO_CHANGE_EMAIL);

  const mutate = ({ email, onSuccess, onError }) => {
    mutation({
      variables: { email },
      onCompleted() {
        if (onSuccess) onSuccess();
      },
      onError(error) {
        if (onError) onError(error);
      },
      refetchQueries: ["checkRequestToChangeEmailToken"],
    });
  };

  return { mutate, loading };
}

export function usePasswordChangeMutation() {
  const [mutation, { loading }] = useMutation(USER_CHANGE_PASSWORD);

  const mutate = ({ newPassword, onSuccess, onError }) => {
    mutation({
      variables: { newPassword },
      onCompleted() {
        if (onSuccess) onSuccess();
      },
      onError(error) {
        if (onError) onError(error);
      },
    });
  };

  return { mutate, loading };
}

export function useEmailChangeStatus() {
  const { data = {}, loading } = useQuery(CHECK_REQUEST_TO_CHANGE_EMAIL_TOKEN);
  const { tokenExpired, updatedEmail } =
    data.checkRequestToChangeEmailToken || {};

  return {
    emailChangeStatus: {
      isPending: !!tokenExpired,
      updatedEmail,
      expiryDate: tokenExpired ? dayjs(tokenExpired) : null,
    },
    loading,
  };
}

export function useEmailConfirmationNotification() {
  const [searchParams] = useSearchParams();
  const hasCheckedParamsRef = useRef(false);
  const { notification } = App.useApp();

  useEffect(() => {
    if (hasCheckedParamsRef.current) return;

    const emailConfirmed = parseInt(searchParams.get("emailConfirmed"), 10);

    if (emailConfirmed === 1 || emailConfirmed === 0) {
      setTimeout(() => {
        emailConfirmed === 1
          ? notification.success({ message: "Имэйл амжилттай шинэчлэгдлээ." })
          : notification.error({
              message: "Имэйл солих хүсэлт амжилтгүй боллоо.",
            });
      }, 100);

      hasCheckedParamsRef.current = true;
    }
  }, [searchParams, notification]);
}
