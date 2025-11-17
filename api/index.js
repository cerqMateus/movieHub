const url =
  "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1";
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhM2NlZjhkZjQ0Y2FjYTljYWJhYzdkOTlhNDk3MjYyNyIsIm5iZiI6MTc2MjE3MDg1OS4xMjMwMDAxLCJzdWIiOiI2OTA4OTdlYjBjMDE5YTBhOWQ0NjQwZmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.lAkyVpsNusCikV8XXShV25OlyQkvpKYerkmLPnKC6mI",
  },
};

fetch(url, options)
  .then((res) => res.json())
  .then((json) => console.log(json))
  .catch((err) => console.error(err));
