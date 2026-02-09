import { useFieldArray, useForm } from "react-hook-form";
import { Field } from "../components/Field";
import { FieldSet } from "../components/FieldSet";

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const { fields, append, remove } = useFieldArray({
    name: "socials",
    control,
  });

  const submitForm = (formData) => {
    console.log(formData);
  };
  return (
    <div className="flex flex-col justify-center items-center">
      <form onSubmit={handleSubmit(submitForm)}>
        <FieldSet label="Register your details:">
          <Field label={"Your Picture:"} error={errors.picture}>
            <input
              {...register("picture", { required: "Picture is required" })}
              type="file"
              name="picture"
              id="picture"
              className={`p-2 box-border w-75 rounded-md border ${errors.picture ? "border-red-500" : "border-gray-200"} cursor-pointer file:mr-3 file:py-1 file:px-4 file:rounded-md file:border-0 file:bg-blue-500 file:text-white file:cursor-pointer`}
            />
          </Field>
          <Field label={"Full Name:"} error={errors.fname}>
            <input
              {...register("fname", { required: "Full Name is required" })}
              type="text"
              name="fname"
              id="fname"
              placeholder="Enter your full name..."
              className={`p-2 box-border w-75 rounded-md border ${errors.fname ? "border-red-500" : "border-gray-200"} `}
            />
          </Field>
          <Field label={"Email:"} error={errors.email}>
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email..."
              className={`p-2 box-border w-75 rounded-md border ${errors.email ? "border-red-500" : "border-gray-200"} `}
            />
          </Field>
          <Field label={"Password:"} error={errors.password}>
            <input
              {...register("password", {
                required: "Password is required",
                // pattern: /^[A-Za-z]+$/i,
                minLength: {
                  value: 8,
                  message: "Your password must be atleast 8 character",
                },
              })}
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password..."
              className={`p-2 box-border w-75 rounded-md border ${errors.password ? "border-red-500" : "border-gray-200"} `}
            />
          </Field>
        </FieldSet>

        <FieldSet label="Register your social handles:">
          {fields.map((field, index) => {
            return (
              <div
                className="flex justify-between items-center w-max"
                key={field.id}
              >
                <Field label={"Social Name:"}>
                  <input
                    {...register(`socials[${index}].name`)}
                    type="text"
                    name={`socials[${index}].name`}
                    id={`socials[${index}].name`}
                    className={`p-2 border box-border w-full rounded-md`}
                  />
                </Field>
                <Field label={"Social URL:"}>
                  <input
                    {...register(`socials[${index}].url`)}
                    type="text"
                    name={`socials[${index}].url`}
                    id={`socials[${index}].url`}
                    className={`p-2 border box-border w-full rounded-md`}
                  />
                </Field>
                <button
                  onClick={() => remove(index)}
                  className="text-md bg-amber-600 text-white px-2 py-0.5 rounded-md cursor-pointer mt-8 mr-2"
                >
                  -
                </button>
              </div>
            );
          })}
          <button
            onClick={() => append({ name: "", url: "" })}
            className="text-md bg-amber-600 text-white px-2 py-0.5 rounded-md cursor-pointer m-auto mt-2"
          >
            +
          </button>
        </FieldSet>
        <div className="text-red-500 font-bold m-auto">
          {errors?.root?.random?.message}
        </div>
        <Field>
          <button className="text-md bg-blue-500 text-white px-5 py-2 rounded-md cursor-pointer m-auto">
            Register
          </button>
        </Field>
      </form>
    </div>
  );
};

export default RegistrationForm;
