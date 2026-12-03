import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(2, "Укажите имя."),
  receive: z.enum(["delivery", "pickup"]),
  address: z.string().trim(),
}).refine((data) => data.receive !== "delivery" || data.address.length > 0, {
  message: "Укажите адрес доставки.",
  path: ["address"],
})

type Values = z.infer<typeof schema>
type SubmitResult = Omit<Values, "address"> & { address?: string }

export default function App() {
  const [result, setResult] = useState<SubmitResult | null>(null)
  const { register, control, handleSubmit, formState: { errors } } =
    useForm<Values>({ resolver: zodResolver(schema),
      defaultValues: { name: "", receive: "delivery", address: "" },
    })

  const receive = useWatch({ control, name: "receive" })

  function onSubmit(values: Values) {
    if (values.receive === "pickup") {
      const { address: _, ...rest } = values
      setResult(rest)
    } else {
      setResult(values)
    }
  }

  return <form noValidate onSubmit={handleSubmit(onSubmit)}>
    <label>Имя <input {...register("name")} /></label>
    {errors.name && <p>{errors.name.message}</p>}

    <div>
      <label><input type="radio" value="delivery" {...register("receive")} /> Доставка</label>
      <label><input type="radio" value="pickup" {...register("receive")} /> Самовывоз</label>
    </div>

    {receive === "delivery" && <>
      <label>Адрес <input {...register("address")} /></label>
      {errors.address && <p>{errors.address.message}</p>}
    </>}

    <button type="submit">Оформить</button>
    {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
  </form>
}
