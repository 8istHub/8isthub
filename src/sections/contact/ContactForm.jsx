import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import useForm from '@/hooks/useForm';
import { submitForm } from '@/utils/api';
import { isEmail, isFilled } from '@/utils/validators';
import { BUDGET_OPTIONS } from '@/utils/constants';
import { services } from '@/data/services';

const initialValues = {
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

const validate = (values) => {
  const errors = {};
  if (!isFilled(values.name)) errors.name = 'Please enter your name.';
  if (!isEmail(values.email)) errors.email = 'Please enter a valid email.';
  if (!isFilled(values.message)) errors.message = 'Tell us a little about your project.';
  return errors;
};

export default function ContactForm() {
  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues,
    validate,
    onSubmit: (data) => submitForm('contact', data),
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-line bg-surface p-6 md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" value={values.name} onChange={handleChange} error={errors.name} placeholder="Your name" />
        <Field label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} placeholder="you@brand.com" />
      </div>
      <Field label="Brand / page name" name="company" value={values.company} onChange={handleChange} placeholder="Optional" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Service" name="service" as="select" value={values.service} onChange={handleChange}>
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </Field>
        <Field label="Budget (INR)" name="budget" as="select" value={values.budget} onChange={handleChange}>
          <option value="">Select a range</option>
          {BUDGET_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Field>
      </div>
      <Field label="Project details" name="message" as="textarea" value={values.message} onChange={handleChange} error={errors.message} placeholder="What are you looking to achieve?" />

      <Button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </Button>

      {status === 'success' && (
        <p role="status" className="text-accent">
          Thanks! Your message is in. We will get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-red-400">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  );
}
