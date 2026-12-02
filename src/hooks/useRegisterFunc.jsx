import { registerFunc } from "@/functions/registerFunc"
import { useMutation } from "@tanstack/react-query"

export const useRegisterFunc = () => {
    const { data, mutate, isPending, isError, isSuccess,error } = useMutation({
        mutationKey: ["register"],
        mutationFn: (data) => registerFunc(data),
        onSuccess: (data) => {
            return data
        },
        onError: (error) => {
           return error
        }

    })
    return { data, mutate, isError, isPending, isSuccess ,error}
}