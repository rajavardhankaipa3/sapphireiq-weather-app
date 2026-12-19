import {useState, useCallback} from "react";
import {Typography} from "@mui/material";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

function WeatherApp()
{
    const [weatherInfo, setWeatherInfo] = useState(null);
    const [lastUpdated, setLastUpdated] = useState("");
    const updateInfo = useCallback((newInfo) =>
    {
        setWeatherInfo(newInfo);
        if (newInfo)
        {
            setLastUpdated(new Date().toLocaleString("en-IN"));
        }
        else
        {
            setLastUpdated("");
        }
    }, []);

    return(
        <div>
            <Typography variant="h3" color="primary"
                sx={{
                    fontSize: {
                        xs: "1.8rem",
                        sm: "2.5rem",
                        md: "3rem"
                    },
                    fontWeight: "bold",
                    mb: 1
                }}
            >
                Weather Application
            </Typography>

            <Typography
                variant="subtitle1"
                color="text.secondary"
                sx={{
                    fontSize: {
                        xs: "0.9rem",
                        sm: "1rem"
                    },
                    mb: 3
                }}
            >
                Get weather information for any city
            </Typography>

            <SearchBox updateWeather={updateInfo} />

            {weatherInfo && (
                <InfoBox weatherInfo={weatherInfo} />
            )}
            {lastUpdated && (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{mt: 2}}
                >
                    Last Updated: {lastUpdated}
                </Typography>
            )}
        </div>
    );
}

export default WeatherApp; 