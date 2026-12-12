import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import useForm from '@/hooks/useForm';
import { submitForm } from '@/utils/api';
import { isEmail, isFilled } from '@/utils/validators';
import { FOLLOWER_RANGES } from '@/utils/constants';

const initialValues = {
  name: '',
  email: '',
  handle: '',
  niche: '',
  followers: '',
  message: '',
};

const validate = (values) => {
  const errors = {};
  if (!isFilled(values.name)) errors.name = 'Please enter your name.';
  if (!isEmail(values.email)) errors.email = 'Please enter a valid email.';
  if (!isFilled(values.handle)) errors.handle = 'Share your main page or profile link.';
  return errors;
};

export default function CreatorForm() {
  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues,
    validate,
    onSubmit: (data) => submitForm('creator', data),
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-3xl space-y-5 rounded-3xl border border-line bg-surface p-6 md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" value={values.name} onChange={handleChange} error={errors.name} placeholder="Your name" />
        <Field label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} placeholder="you@email.com" />
      </div>
      <Field label="Main page / profile link" name="handle" value={values.handle} onChange={handleChange} error={errors.handle} placeholder="instagram.com/yourpage" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Niche" name="niche" value={values.niche} onChange={handleChange} placeholder="Beauty, tech, fitness..." />
        <Field label="Followers" name="followers" as="select" value={values.followers} onChange={handleChange}>
          <option value="">Select a range</option>
          {FOLLOWER_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </Field>
      </div>
      <Field label="Anything else?" name="message" as="textarea" value={values.message} onChange={handleChange} placeholder="What are you looking for: brand deals, page management, editing?" />

      <Button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending...' : 'Join the Network'}
      </Button>

      {status === 'success' && (
        <p role="status" className="text-accent">
          Welcome aboard! We will review your page and reach out soon.
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-red-400">
          Something went wrong. Please try again in a moment.
        </p>
      )}
    </form>
  );
}
