import {useFormik} from "formik"
import movieSchema from "../schemas/movieSchema";

const MovieForm = ({addMovies}) => {

    const formik = useFormik({
        initialValues: {
            movieName: "",
            description: "",
            releaseDate: "",
        },
        validationSchema: movieSchema,
        onSubmit: (values, actions) => {
            addMovies(values);
            actions.resetForm();
        }
    })

    console.log(formik.errors)

    return (
        <>
            <form onSubmit={formik.handleSubmit}>
                <h1>Add Movie</h1>
                <label htmlFor="movieName">Movie Name: </label>
                <input 
                    id="movieName"
                    name="movieName"
                    type="text" 
                    placeholder="Enter Movie Name" 
                    value={formik.values.movieName} 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={formik.errors.movieName && formik.touched.movieName ? "input-error" : ""}
                />
                {formik.errors.movieName && formik.touched.movieName && <p className="error-msg">{formik.errors.movieName}</p>}
                <label htmlFor="releaseDate">Release Year: </label>
                <input
                    id="releaseDate"
                    type="date"
                    name="releaseDate"
                    value={formik.values.releaseDate}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={formik.errors.releaseDate && formik.touched.releaseDate ? "input-error" : ""}
                />
                {formik.errors.releaseDate && formik.touched.releaseDate && <p className="error-msg">{formik.errors.releaseDate}</p>}
                <label htmlFor="description">Description: </label>
                <textarea 
                    id="description"
                    placeholder="Enter a description about the movie"
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={formik.errors.description && formik.touched.description ? "input-error" : ""}
                    rows={6}
                />
                {formik.errors.description && formik.touched.description && <p className="error-msg">{formik.errors.description}</p>}
                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default MovieForm;