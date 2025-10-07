import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
dayjs.extend(relativeTime)

export const FROM_TIME = (date:string)=>{
    return dayjs(date).fromNow()
}