/**
 * 
 * @param data 
 * @param key 
 * @returns 
 */
export default function getDataByKey(data: any[], key: string | number): any[]{
    let result: any[] = [];
    if(data.length > 0){
        data.forEach((item) => {
            if(item.hasOwnProperty(key)){
                result = (item[key]);
            }
        });
    }
    return result;
}