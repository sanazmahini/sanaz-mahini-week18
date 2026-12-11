
import * as yup from 'yup'

const contactSchema = yup.object({
  name: yup
    .string()
    .required('نام و نام خانوادگی الزامی است')
    .min(3, 'نام باید حداقل ۳ کاراکتر باشد'),

  email: yup
    .string()
    .required('ایمیل الزامی است')
    .email('فرمت ایمیل معتبر نیست'),

  job: yup
    .string()
    .required('شغل الزامی است'),

  mobile: yup
    .string()
    .required('شماره موبایل الزامی است')
    .matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست')
})

export default contactSchema
