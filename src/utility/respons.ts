import type { Response } from "express"


type data<T> = {
    status: number,
    success: boolean,
    message: string,
    data?: T,
    error?: any
}

const ResponseAll = <T>(res: Response, data: data<T>) => {
    res.status(data.status).json({
        "success": data.success,
        "message": data.message,
        "data": data.data,
        "error": data.error
    })
}

export default ResponseAll