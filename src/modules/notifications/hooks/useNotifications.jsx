import { useContext } from "react";
import { useMutation, useQuery, useSubscription } from "@apollo/client";
import { useAppContext } from "@/app/providers/AppProvider";
import { mutations, queries, subscriptions } from "../graphql";
import { useGenerateParams } from "../../common/hooks/useGenerateParams";

export const useNotification = () => {
  const { currentUser } = useAppContext();
  const { targetType = "personal" } = useGenerateParams();

  const FETCH_PER_PAGE = 10;

  const { data, loading, fetchMore, refetch } = useQuery(
    queries.notifications,
    {
      variables: {
        page: 1,
        perPage: FETCH_PER_PAGE,
        targetType,
      },
    },
  );

  const unreadNotificationsQuery = useQuery(queries.notifications, {
    variables: {
      page: 1,
      perPage: FETCH_PER_PAGE,
      requireRead: true,
      targetType,
    },
  });

  const totalCountQuery = useQuery(queries.notificationCounts);
  const unreadCountQuery = useQuery(queries.notificationCounts, {
    variables: {
      requireRead: true,
    },
  });

  const { data: countsWithTargetType } = useQuery(queries.notificationCounts, {
    variables: {
      targetType,
    },
  });

  const { data: unreadCountsWithTargetType } = useQuery(
    queries.notificationCounts,
    {
      variables: {
        targetType,
        requireRead: true,
      },
    },
  );

  const { data: groupCount } = useQuery(queries.notificationCounts, {
    variables: {
      targetType: "group",
      requireRead: true,
    },
  });

  const { data: personalCount } = useQuery(queries.notificationCounts, {
    variables: {
      targetType: "personal",
      requireRead: true,
    },
  });

  const [markAsReadMutation] = useMutation(mutations.markAsRead);

  const handleLoadMore = async (requireRead) => {
    // let notificationsLength = data.notifications.length || 0;
    let notificationsLength = !requireRead
      ? data.notifications.length || 0
      : unreadNotificationsQuery.data.notifications.length || 0;

    // if (notificationsLength === totalCountQuery) {
    //   return data.notificationRead;
    // }

    const fetchParams = {
      variables: {
        page: parseInt(notificationsLength / FETCH_PER_PAGE + 1),
        perPage: FETCH_PER_PAGE,
        requireRead,
      },
      updateQuery(prev, { fetchMoreResult }) {
        if (!fetchMoreResult) {
          return prev;
        }

        const fetchedNotifications = fetchMoreResult.notifications || [];

        const prevNotifications = prev.notifications || [];

        if (fetchedNotifications) {
          return {
            notifications: removeDuplicates(
              [...prevNotifications, ...fetchedNotifications],
              "_id",
            ),
          };
        }
      },
    };

    const fetcher = !requireRead
      ? fetchMore
      : unreadNotificationsQuery.fetchMore;

    fetcher(fetchParams);

    return removeDuplicates(data.notifications);
  };

  useSubscription(subscriptions.notificationSubscription, {
    variables: {
      userId: currentUser._id,
    },
    onData: (subscriptionData) => {
      if (!subscriptionData) {
        return null;
      }

      fetchMore({});
      unreadNotificationsQuery.refetch();
      unreadCountQuery.refetch();
      totalCountQuery.refetch();
    },
  });

  useSubscription(subscriptions.notificationRead, {
    variables: {
      userId: currentUser._id,
    },

    onData: (subscriptionData) => {
      if (!subscriptionData) {
        return null;
      }

      refetch({});
      unreadNotificationsQuery.refetch();
      unreadCountQuery.refetch();
    },
  });

  const markAsRead = (_ids) => {
    markAsReadMutation({
      variables: {
        _ids,
      },
    });
  };

  const notifications = data ? data.notifications : [];
  let notificationsCount = totalCountQuery.data
    ? totalCountQuery.data.notificationCounts
    : 0;

  const unreadNotificationsCount = unreadCountQuery?.data;

  const removeDuplicates = (array, key) =>
    array.filter((obj, index, self) => {
      return (
        index ===
        self.findIndex((el) => {
          return el[key] === obj[key];
        })
      );
    });

  return {
    loading,
    notifications,
    notificationsCount,
    handleLoadMore,
    markAsRead,
    unreadNotificationsCount,
    fetchMore,
    unreadNotificationsQuery,
    countsWithTargetType: countsWithTargetType?.notificationCounts,
    unreadCountsWithTargetType: unreadCountsWithTargetType?.notificationCounts,
    groupCount: groupCount?.notificationCounts,
    personalCount: personalCount?.notificationCounts,
  };
};
