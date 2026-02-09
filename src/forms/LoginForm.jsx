import { useForm } from "react-hook-form";
import { Field } from "../components/Field";
import { FieldSet } from "../components/FieldSet";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();

  const submitForm = (formData) => {
    console.log(formData);

    const user = { email: "prinon96@gmail.com", password: "12345678" };

    const found =
      formData.email === user.email && formData.password === user.password;

    if (!found) {
      setError("root.random", {
        message: `User with email ${formData.email} is not found`,
        type: "random",
      });
    }
  };
  return (
    <div className="flex flex-col justify-center items-center">
      <form onSubmit={handleSubmit(submitForm)}>
        <FieldSet label="Enter login details">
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
        <div className="text-red-500 font-bold m-auto">
          {errors?.root?.random?.message}
        </div>
        <Field>
          <button className="text-md bg-blue-500 text-white px-5 py-2 rounded-md cursor-pointer m-auto">
            Login
          </button>
        </Field>
      </form>
    </div>
  );
};

export default LoginForm;
