import { GEOGRAPHY_CONFIG } from "./geography.constants";

export const getGeographyFormConfig = () => {
  const { LABELS } = GEOGRAPHY_CONFIG.UI;

  return [
    [
      {
        name: "name",
        label: LABELS.FORM.FIELDS.NAME,
        placeholder: LABELS.FORM.PLACEHOLDERS.NAME,
        component: "input",
      },
      {
        name: "code",
        label: LABELS.FORM.FIELDS.CODE,
        placeholder: LABELS.FORM.PLACEHOLDERS.CODE,
        component: "input",
      },
    ],
  ];
};

export const getGeographyDefaultValues = (item) => ({
  id: item?.id || undefined,
  name: item?.name || "",
  code: item?.code || "",
});
