// MovieForm.jsx - Netflix-Style Movie Admin Dashboard
import React, { useEffect } from "react";
import "../App.css";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addMovie, getMovie, updateMovie } from "../feature/moiveSlices";
import { useNavigate, useParams } from "react-router-dom";
import { getGenre } from "../feature/genreSlice";

const MovieForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  /* ================= SUBMIT ================= */
  const onSubmit = (data) => {
    if (id) {
      // 🔁 UPDATE MOVIE
      dispatch(updateMovie({ id, data }));
      alert("Movie Updated Successfully ✅");
    } else {
      // ➕ ADD MOVIE
      dispatch(addMovie(data));
      alert("Movie Added Successfully ✅");
    }

    reset();
    navigate("/moiveView");
  };

  /* ================= STORE ================= */
  const { movie } = useSelector((state) => state.movie);
  const { gener } = useSelector((state) => state.genre);

  const currentMovie = movie.find((ele) => ele.id == id);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    dispatch(getMovie());
    dispatch(getGenre());
  }, []);

  useEffect(() => {
    if (currentMovie) {
      reset(currentMovie);
    }
  }, [currentMovie]);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-container">
        <div className="page-header">
          <div className="header-content">
            <div className="header-icon">🎥</div>
            <div>
              <h1 className="page-title">
                {id ? "Update Movie" : "Add Movie"}
              </h1>
              <p className="page-subtitle">Add new title to streaming catalog</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">1,247</span>
              <span className="stat-label">Movies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">+12%</span>
              <span className="stat-label">This month</span>
            </div>
          </div>
        </div>

        <div className="content-card">
          <form onSubmit={handleSubmit(onSubmit)} className="movie-form">
            <div className="form-section">
              <h3 className="section-title">Movie Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <span className="required">*</span>Title
                  </label>
                  <input
                    type="text"
                    placeholder="Enter movie title"
                    className={`form-input ${errors.name ? "error" : ""}`}
                    {...register("name", {
                      required: "Title is required",
                    })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="required">*</span>Genre
                  </label>
                  <select
                    className={`form-input ${errors.genre ? "error" : ""}`}
                    {...register("genre", { required: true })}
                  >
                    <option value="">Select genre</option>
                    {gener.map((item) => (
                      <option key={item.id} value={item.gener}>
                        {item.gener}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">Poster Image</h3>
              <input
                type="url"
                placeholder="https://image.tmdb.org/t/p/w500/..."
                className="form-input"
                {...register("movieImg", { required: true })}
              />
            </div>

            <div className="form-section">
              <h3 className="section-title">Description</h3>
              <textarea
                className="form-input"
                placeholder="description of movie..."
                {...register("movieDes", { required: true })}
              />
            </div>

           

            <div className="form-section">
  <h3 className="section-title">Additional Details</h3>

  <div className="form-row">
    <div className="form-group">
      <label className="form-label">
        <span className="required">*</span>Release Date
      </label>

      <input
        id="release-date"
        type="date"
        className={`form-input ${errors.movieDate ? "error" : ""}`}
        {...register("movieDate", {
          required: "Release date is required",
        })}
      />

      {errors.movieDate && (
        <div className="error-text">{errors.movieDate.message}</div>
      )}
    </div>

    <div className="form-group">
      <label className="form-label">Runtime</label>

      <input
        id="movie-runtime"
        type="number"
        placeholder="120"
        min="1"
        max="600"
        className="form-input"
        {...register("runtime")}
      />

      <div className="input-helper">Minutes</div>
    </div>
  </div>
</div>


            <div className="form-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => reset()}
              >
                Reset Form
              </button>

              <button type="submit" className="btn btn-primary">
                {id ? "Update Movie" : "Add Movie"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MovieForm;
