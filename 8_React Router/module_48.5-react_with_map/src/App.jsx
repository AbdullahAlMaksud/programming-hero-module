import './App.css'
import GoogleMapReact from 'google-map-react';
import { googleAPIKey } from './googleAPIKey';

const AnyReactComponent = ({ text }) => <div>{text}</div>;

function App() {

  return (
    <>
      <div style={{ height: '550px', width: '500px' }}>
        <GoogleMapReact
          bootstrapURLKeys={{ key: googleAPIKey }}
          defaultCenter={defaultProps.center}
          defaultZoom={defaultProps.zoom}
        >
          <AnyReactComponent
            lat={59.955413}
            lng={30.337844}
            text="My Marker"
          />
        </GoogleMapReact>
      </div>
    </>
  )
}

export default App
