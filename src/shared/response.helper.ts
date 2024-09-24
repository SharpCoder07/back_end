export const successResponse = (data: any, message: string) => {
    return {
        status: true,
        message: message,
        data
    }
}

export const errorResponse = (data: any, message: string) => {
    return {
        status: false,
        message: message,
        data
    }
}