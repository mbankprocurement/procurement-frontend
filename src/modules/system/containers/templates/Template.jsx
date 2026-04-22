import { useMutation } from "@apollo/client";
import { Alert } from "../../../common/components";
import { mutations } from "../../graphql";
import Template from "../../components/templates/Template";

export default function TemplateContainer(props) {
  const [saveMutation] = useMutation(mutations.CONFIGS_SAVE_TEMPLATE);

  const onSubmit = (doc) => {
    const { kind, parentName } = props;
    const variables = { name: parentName, kind, ...doc };

    saveMutation({ variables })
      .then(() => {
        Alert.success("Амжилттай хадгаллаа");
        props.refetch();
      })
      .catch((error) => {
        Alert.error(error.message);
      });
  };

  const updatedProps = { ...props, onSubmit };

  return <Template {...updatedProps} />;
}
