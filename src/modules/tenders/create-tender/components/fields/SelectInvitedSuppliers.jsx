import { memo, useRef, useMemo, useState, useEffect } from "react";
import { Select, Spin } from "antd";
import { debounce } from "lodash";

import { useSuppliersOptions } from "@/modules/tenders/hooks/create/useTenderCreate";

export const SelectInvitedSuppliers = memo(
  ({ debounceTimeout = 800, invitedSuppliers, ...props }) => {
    const fetchCompanies = useSuppliersOptions();

    // Populate invited supplier options
    const defaultOptions = invitedSuppliers?.map((supplier) => ({
      value: supplier._id,
      label: supplier?.basicInfo?.name,
    }));

    const [fetching, setFetching] = useState(false);
    const [options, setOptions] = useState(defaultOptions || []);
    const fetchRef = useRef(0);

    const debounceFetcher = useMemo(() => {
      const loadOptions = (value) => {
        if (value.trim()?.length === 0) return;

        fetchRef.current += 1;
        const fetchId = fetchRef.current;
        setOptions([]);
        setFetching(true);
        fetchCompanies({
          variables: {
            search: value.trim(),
          },
        }).then(({ data }) => {
          if (fetchId !== fetchRef.current) {
            // for fetch callback order
            return;
          }

          const newOptions = data.suppliersByNameReg?.map((item) => ({
            label: item.basicInfo.name,
            value: item._id,
          }));

          setOptions(newOptions);
          setFetching(false);
        });
      };
      return debounce(loadOptions, debounceTimeout);
    }, [fetchCompanies, debounceTimeout]);

    return (
      <Select
        mode="multiple"
        placeholder="Байгууллагын нэрийг оруулж сонгоно уу."
        filterOption={false}
        onSearch={debounceFetcher}
        notFoundContent={fetching ? <Spin size="small" /> : null}
        options={options}
        {...props}
      />
    );
  },
);

SelectInvitedSuppliers.displayName = "SelectInvitedSuppliers";

export default SelectInvitedSuppliers;
