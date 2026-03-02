export const weatherReducer = (state, action) => {
    switch (action.type) {
      case 'SET_CITY':
        return { ...state, city: action.payload };
      case 'SET_WEATHER_DATA':
        return { ...state, weatherData: action.payload, error: "" };
      case 'SET_ERROR':
        return {...state, error: action.payload};
      case 'SET_LOADING':
        return {...state, loading: action.payload};
      default:
        return state;
    }
};