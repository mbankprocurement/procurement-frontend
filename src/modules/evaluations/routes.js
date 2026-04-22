export default [
  {
    path: "/evaluations",
    lazy: () => import("./components/Evaluations"),
  },
  {
    path: "/evaluations/:id",
    lazy: () => import("./components/EditEvaluation"),
  },
];
