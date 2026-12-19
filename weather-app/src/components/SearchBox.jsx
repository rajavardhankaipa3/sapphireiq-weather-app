import {useState, useEffect, useCallback} from "react";
import {TextField, Button, Alert, CircularProgress, Typography, Box} from "@mui/material";

function SearchBox({updateWeather})
{
    const [city, setCity] = useState("Hyderabad");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [empty, setEmpty] = useState(false);
    const validationMessage =
    city.trim() === ""
        ? "Please enter a city name"
        : city.trim().length < 2
            ? "Enter at least 2 characters"
            : "";
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    const getWeather = useCallback(async (cityName) =>
    {
        try
        {
            if (!API_KEY)
            {
                setError("Weather API key is missing");
                return;
            }
            const response = await fetch(
                API_URL + "?q=" + encodeURIComponent(cityName.trim())
                + "&appid=" + API_KEY + "&units=metric"
            );

            if (response.status === 404)
            {
                setError("City not found. Please enter a valid city name");
                return;
            }

            if (response.status === 401)
            {
                setError("Invalid API key. Please check your configuration");
                return;
            }

            if (response.status === 429)
            {
                setError("Too many requests. Please try again later");
                return;
            }

            if (response.status >= 500)
            {
                setError("Weather server is unavailable. Please try again later");
                return;
            }

            if (!response.ok)
            {
                setError("Unable to get weather data");
                return;
            }
            const data = await response.json();
            if (
                !data ||
                !data.main ||
                !Array.isArray(data.weather) ||
                data.weather.length === 0 ||
                !data.weather[0] ||
                !data.wind ||
                !data.sys
            )
            {
                setEmpty(true);
                return;
            }
            const weatherInfo = {
                city: data.name,
                temp: data.main.temp,
                tempMin: data.main.temp_min,
                tempMax: data.main.temp_max,
                humidity: data.main.humidity,
                feelsLike: data.main.feels_like,
                description: data.weather[0].description,
                condition: data.weather[0].main,
                windSpeed: data.wind.speed,
                country: data.sys.country,
            };

            updateWeather(weatherInfo);
        }
        catch (error)
        {
            console.error("API Error:", error);
            if (error instanceof TypeError)
            {
                setError("Unable to connect to weather API. Please check your internet connection");
            }
            else
            {
                setError("Unable to process weather data. Please try again");
            }
        }
        finally
        {
            setLoading(false);
        }
    },[API_URL, API_KEY, updateWeather]);

    useEffect(() =>
    {
        const timer = setTimeout(() =>
        {
            getWeather("Hyderabad");
        }, 0);

        return () => clearTimeout(timer);
    }, [getWeather]);
    
    function handleChange(event)
    {
        setCity(event.target.value);
        setError("");
    }

    function handleSubmit(event)
    {
        event.preventDefault();

        if (city.trim() === "")
        {
            setError("Please enter a city name");
            return;
        }

        if (city.trim().length < 2)
        {
            setError("Enter at least 2 characters");
            return;
        }
        setLoading(true);
        setError("");
        setEmpty(false);   
        updateWeather(null); 
        getWeather(city);
    }

    return(
        <div>
            <h2>Search Weather</h2>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        sm: "row"
                    },
                    justifyContent: "center",
                    alignItems: {
                        xs: "stretch",
                        sm: "flex-start"
                    },
                    gap: 2,
                    maxWidth: 500,
                    mx: "auto"
                }}
            >

            <TextField
                label="Enter city name"
                variant="outlined"
                value={city}
                onChange={handleChange}
                error={validationMessage !== "" || error !== ""}
                helperText={validationMessage}
                disabled={loading}
                sx={{
                    width: {xs: "100%", sm: 280}
                }}
            />

            <Button
                variant="contained"
                type="submit"
                disabled={loading}
                sx={{
                    height: 56,
                    width: {xs: "100%", sm: "auto"}
                }}
            >
                {loading ? (
                    <>
                        <CircularProgress
                            size={20}
                            color="inherit"
                            sx={{mr: 1}}
                        />
                        Loading...
                    </>
                ) : (
                    "Search"
                )}
            </Button>
            </Box>

            <p>Selected city: {city}</p>
            {loading && (
                <div style={{marginTop: "20px"}}>
                    <CircularProgress size={40} />

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{mt: 1}}
                    >
                        Fetching weather information...
                    </Typography>
                </div>
            )}
            {empty && !loading && (
                <Alert
                    severity="info"
                    sx={{
                        maxWidth: 400,
                        mx: "auto",
                        mt: 2,
                        textAlign: "left"
                    }}
                >
                    No weather results found. Please try another city.
                </Alert>
            )}
            {error && (
                <Alert
                    severity="error"
                    sx={{
                        maxWidth: 400,
                        mx: "auto",
                        mt: 2,
                        textAlign: "left"
                    }}
                >
                     No weather results found. Please try another city.
                </Alert>
            )}
        </div>
    );
}

export default SearchBox;