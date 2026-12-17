import {useState} from "react";
import {Card, CardContent, CardMedia, Typography, Switch, FormControlLabel} from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AirIcon from "@mui/icons-material/Air";

function InfoBox({weatherInfo})
{
    const [isFahrenheit, setIsFahrenheit] = useState(false);
    const SUNNY_IMAGE =
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";

    const CLOUDY_IMAGE =
    "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31";

    const RAINY_IMAGE =
    "https://images.unsplash.com/photo-1519692933481-e162a57d6721";

    const SNOWY_IMAGE =
    "https://images.unsplash.com/photo-1478265409131-1f65c88f965c";

    const DEFAULT_IMAGE = CLOUDY_IMAGE;

function convertTemperature(temperature)
{
    if (isFahrenheit)
    {
        return ((temperature * 9 / 5) + 32).toFixed(2);
    }
    else
    {
        return temperature.toFixed(2);
    }
}
const temperatureUnit = isFahrenheit ? "°F" : "°C";

function getWeatherImage()
{
    if (
        weatherInfo.condition === "Snow" ||
        weatherInfo.temp <= 0
    )
    {
        return SNOWY_IMAGE;
    }
    else if (
        weatherInfo.condition === "Rain" ||
        weatherInfo.condition === "Drizzle" ||
        weatherInfo.condition === "Thunderstorm"
    )
    {
        return RAINY_IMAGE;
    }
    else if (weatherInfo.condition === "Clear")
    {
        return SUNNY_IMAGE;
    }
    else if (weatherInfo.condition === "Clouds")
    {
        return CLOUDY_IMAGE;
    }
    else
    {
        return DEFAULT_IMAGE;
    }
}
function getWeatherIcon()
{
    if (
        weatherInfo.condition === "Snow" ||
        weatherInfo.temp <= 0
    )
    {
        return <AcUnitIcon sx={{ color: "skyblue", fontSize: 40 }} />;
    }
    else if (weatherInfo.condition === "Thunderstorm")
    {
        return <ThunderstormIcon sx={{ color: "gray", fontSize: 40 }} />;
    }
    else if (
        weatherInfo.condition === "Rain" ||
        weatherInfo.condition === "Drizzle"
    )
    {
        return <WaterDropIcon sx={{color: "blue", fontSize: 40}} />;
    }
    else if (weatherInfo.condition === "Clear")
    {
        return <WbSunnyIcon sx={{color: "orange", fontSize: 40}} />;
    }
    else if (weatherInfo.condition === "Clouds")
    {
        return <CloudIcon sx={{color: "gray", fontSize: 40}} />;
    }
    else if (
        weatherInfo.condition === "Haze" ||
        weatherInfo.condition === "Mist" ||
        weatherInfo.condition === "Fog"
    )
    {
        return <AirIcon sx={{color: "gray", fontSize: 40}} />;
    }
    else
    {
        return <CloudIcon sx={{color: "gray", fontSize: 40}} />;
    }
}

    const temperatureColor =
        weatherInfo.temp > 30
            ? "red"
            : weatherInfo.temp < 10
                ? "blue"
                : "text.primary";
    return(
        <div>
            <h2>Weather Information</h2>
            <FormControlLabel
                control={
                    <Switch
                        checked={isFahrenheit}
                        onChange={(event) =>
                            setIsFahrenheit(event.target.checked)
                        }
                    />
                }
                label={isFahrenheit ? "Fahrenheit (°F)" : "Celsius (°C)"}
/>
            <Card
                sx={{
                    maxWidth: {
                        xs: "100%",
                        sm: 400
                    },
                    width: "100%",
                    mx: "auto",
                    mt: 2,
                    borderRadius: 3,
                    boxShadow: 3,
                    boxSizing: "border-box"
                }}
>
                <CardMedia
                    component="img"
                     image={getWeatherImage()}
                    alt={weatherInfo.description}
                    onError={(event) =>
                    {
                        if (event.currentTarget.src !== DEFAULT_IMAGE)
                        {
                            event.currentTarget.src = DEFAULT_IMAGE;
                        }
                    }}
                    sx={{
                        height: {
                            xs: 150,
                            sm: 180,
                            md: 200
                        },
                        objectFit: "cover"
                    }}
                />
                <CardContent
                    sx={{
                        p: {
                            xs: 2,
                            sm: 3
                        }
                    }}
                >
                    <Typography variant="h5" gutterBottom>
                        {weatherInfo.city}, {weatherInfo.country}
                    </Typography>
                    <div>
                        {getWeatherIcon()}
                    </div>
                    <Typography
                        variant="h3"
                        color={temperatureColor}
                        sx={{
                            fontWeight: "bold",
                            mt: 1,
                            fontSize: {
                                xs: "2rem",
                                sm: "3rem"
                            }
                        }}
                    >
                        {convertTemperature(weatherInfo.temp)}
                        {temperatureUnit}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                    >
                        Current Temperature
                    </Typography>
                    <Typography variant="body1">
                        Minimum Temperature: {convertTemperature(weatherInfo.tempMin)}
                        {temperatureUnit}
                    </Typography>
                    <Typography variant="body1">
                        Maximum Temperature: {convertTemperature(weatherInfo.tempMax)}
                        {temperatureUnit}
                    </Typography>
                    <Typography variant="body1">
                        Humidity: {weatherInfo.humidity}%
                    </Typography>
                    <Typography variant="body1">
                        Feels Like: {convertTemperature(weatherInfo.feelsLike)}
                        {temperatureUnit}
                    </Typography>
                    <Typography variant="body1">
                        Weather: {weatherInfo.description}
                    </Typography>
                    <Typography variant="body1">
                        Wind Speed: {weatherInfo.windSpeed} m/s
                    </Typography>
                </CardContent>
            </Card>
        </div>
    );
}
export default InfoBox;