import { useState } from "react";
import { useQuery } from "@apollo/client";
import { Form, Select } from "antd";
import { queries } from "../../graphql";
import Template from "../../containers/templates/Template";

export default function Templates({ options, name }) {
  const [kind, setKind] = useState("");
  const [template, setTemplate] = useState();
  const { data, refetch } = useQuery(queries.GET_TEMPLATES_CONFIG);
  const { config = {} } = data || {};

  const onChangeKind = (value) => {
    setKind(value);
    const templates = config ? config[`${name}Templates`] : {};
    const currentTemplate =
      templates && templates[value]
        ? templates[value]
        : {
            subject: "",
            content: "",
          };

    setTemplate(currentTemplate);
  };

  const renderContent = () => {
    if (!template) {
      return null;
    }

    return (
      <Template
        parentName={`${name}Templates`}
        kind={kind}
        template={template}
        refetch={refetch}
      />
    );
  };

  return (
    <div>
      <Form.Item label="Төрөл" labelCol={{ span: 24 }}>
        <Select
          style={{ width: "100%" }}
          options={options}
          defaultValue={kind}
          onChange={(value) => onChangeKind(value)}
        />
      </Form.Item>

      {renderContent()}
    </div>
  );
}
