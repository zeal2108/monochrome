export type ActionSuccessResponseType<T> = {
    success: true,
    data : T 
}

export type ActionErrorResponseType = {
    success : false,
    error : { message : string }
}