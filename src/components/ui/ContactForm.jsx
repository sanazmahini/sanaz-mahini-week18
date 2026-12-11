
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import Input from './Input'
import Button from './Button'
import Modal from './Modal'
import contactSchema from '../../validations/contactSchema'
import './contactForm.css'

const ContactForm = ({ contact, onSave, onCancel }) => {
  const [showModal, setShowModal] = useState(false)
  const [pendingData, setPendingData] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: contact?.name || '',
      email: contact?.email || '',
      job: contact?.job || '',
      mobile: contact?.mobile || ''
    }
  })

  useEffect(() => {
    reset({
      name: contact?.name || '',
      email: contact?.email || '',
      job: contact?.job || '',
      mobile: contact?.mobile || ''
    })
  }, [contact, reset])


  const onValid = (data) => {
    setPendingData(data)
    setShowModal(true)
  }


  const saveEditHandler = () => {
    const updateContact = {
      ...(contact || {}),
      ...pendingData
    }

    onSave(updateContact)
    setShowModal(false)
    setPendingData(null)
  }

  return (
    <section className='contactForm'>
      <div className='formHeader'>
        <div>
          <span className='formEyebrow'>اطلاعات مخاطب</span>
          <h2>
            {contact ? 'ویرایش مخاطب' : 'افزودن مخاطب جدید'}
          </h2>
        </div>
      </div>

      <form onSubmit={handleSubmit(onValid)}>
        <div className='formGrid'>

          <Input
            type='text'
            text='نام و نام خانوادگی'
            placeholder='نام مخاطب را وارد کنید'
            {...register('name')}
            error={errors.name?.message}
          />

          <Input
            type='email'
            text='ایمیل'
            placeholder='example@email.com'
            {...register('email')}
            error={errors.email?.message}
          />

          <Input
            type='text'
            text='شغل'
            placeholder='شغل مخاطب'
            {...register('job')}
            error={errors.job?.message}
          />

          <Input
            type='text'
            text='تلفن همراه'
            placeholder='شماره تماس'
            {...register('mobile')}
            error={errors.mobile?.message}
          />

        </div>

        <div className='formActions'>
          <Button
            className='saveButton'
            type='submit'
          >
            {contact ? 'اعمال تغییرات' : 'ثبت مخاطب'}
          </Button>

          <Button
            className='cancelButton'
            onClick={onCancel}
          >
            انصراف
          </Button>
        </div>
      </form>

      {showModal && (
        <Modal
          onConfirm={saveEditHandler}
          textBtn={contact ? 'اعمال تغییرات' : 'ثبت مخاطب'}
          onClose={() => setShowModal(false)}
          textBtnRefuse='انصراف'
        >
          {contact
            ? 'آیا از اعمال تغییرات اطمینان دارید؟'
            : 'اطلاعات مخاطب جدید ثبت شود؟'}
        </Modal>
      )}
    </section>
  )
}

export default ContactForm
