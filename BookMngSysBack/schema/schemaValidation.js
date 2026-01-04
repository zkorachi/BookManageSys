import * as Yup from 'yup';

export const schema = Yup.object().shape({
    title: Yup.string().required(),
    author: Yup.string().required(),
    publicationYear: Yup.number().integer().min(500).max(new Date().getFullYear()).required(),
  });

