import { loginFunc } from "@/functions/loginFunc"
import { useMutation } from "@tanstack/react-query"

export const useLoginFunc = () => {
    const { data, mutate, isPending, isError, isSuccess,error } = useMutation({
        mutationKey: ["login"],
        mutationFn: (data) => loginFunc(data),
        onSuccess: (data) => {
            return data
        },
        onError: (error) => {
           return error
        }

    })
    return { data, mutate, isError, isPending, isSuccess ,error}
}