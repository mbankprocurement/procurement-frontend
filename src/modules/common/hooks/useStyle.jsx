import { createStyles } from "antd-style";

const useStyle = createStyles(({ css, token }) => {
  const { antCls = "ant" } = token;

  return {
    customTable: css`
      .${antCls}-table-container {
        .${antCls}-table-body, .${antCls}-table-content {
          scrollbar-width: thin;
          scrollbar-color: #eaeaea transparent;
          scrollbar-gutter: stable;
        }
      }
    `,
    customRadio: css`
      .ant-radio-wrapper::after {
        content: none;
      }
    `,
  };
});

export default useStyle;
