import { Column, DataType } from "sequelize-typescript";
import moment from "moment";

export function DateWithTime(options = {}) {
  return (target: any, propertyName: string) => {
    Column({
      type: DataType.DATE,
      ...options,
      get(this: any) {
        const rawDate = this.getDataValue(propertyName) as Date;
        return rawDate ? moment.utc(rawDate).format("YYYY-MM-DD HH:mm") : null;
      },
      set(this: any, value: string | Date) {
        const parsedDate = moment.utc(value, "YYYY-MM-DD HH:mm").toDate();
        this.setDataValue(propertyName, parsedDate);
      },
    })(target, propertyName);
  };
}
