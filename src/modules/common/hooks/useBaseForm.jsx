import { Field } from "../components";

export default function useBaseForm(props) {
  // field names
  const fieldDefs = [];

  function getFieldValueFromLocal(name) {
    const { localStorageKey } = props;

    const localValue = JSON.parse(
      localStorage.getItem(localStorageKey) || "{}",
    );

    return localValue[name];
  }

  function save(extra = {}) {
    // this.props.form.validateFieldsAndScroll(err => {
    //   if (!err) {
    //     const doc = { ...this.getFormValues(), ...(extra || {}) };
    //     this.resetLocalStorage();
    //     if (this.props.nextTab && !lastTab) this.props.nextTab();
    //     return this.props.save(doc);
    //   }
    // });
    props.form.validateFields
      .then((values) => {
        console.log(values);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  function handleSubmit() {
    save();
  }

  // function save(extra = {}) {
  //   form
  // }

  function renderField(definations) {
    const {
      initialValue,
      name,
      dataType = "string",
      isVisible,
      showExtendedField,
    } = definations;

    // const data = props.data || {};
    // const viewMode = props.viewMode;

    fieldDefs.push({ name, dataType });

    // definations.initialValue = getFieldValueFromLocal(name);

    // if (typeof definations.initialValue === 'undefined') {
    //   definations.initialValue = initialValue || data[name];
    // }

    return <Field key={`${name}-${isVisible}`} {...definations} />;
    // return (
    //   <Form.Item label={definations.label} name = {definations.name}>
    //     <Input  name={definations.name} />
    //   </Form.Item>
    // );
  }

  //return the base form items from this custom hook

  return {
    renderField,
  };
}
