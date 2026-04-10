import * as yup from "yup";

const movieSchema = yup.object().shape({
    movieName: yup.string().max(50).required('This Field is Required!'),
    releaseDate: yup.date().required('This Field is Required!'),
    description: yup.string().required('This Field is Required!')
})

export default movieSchema;