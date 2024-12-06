import { Column, DataType } from "sequelize-typescript";
import moment from "moment";

export function DateWithTime(options = {}) {
  return (target: any, propertyName: string) => {
    Column({
      type: DataType.DATE,
      ...options,
      get(this: any) {
        const rawDate = this.getDataValue(propertyName) as Date;
        return rawDate ? moment(rawDate).format("YYYY-MM-DD HH:mm") : null;
      },
      set(this: any, value: string | Date) {
        this.setDataValue(propertyName, new Date(value));
      },
    })(target, propertyName);
  };
}
