import LoadingBarModule from '@dimasmds/react-redux-loading-bar';

const LoadingBar = LoadingBarModule.default || LoadingBarModule;

function LoadingBarWrapper() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <LoadingBar style={{ backgroundColor: '#c2410c', height: '3px' }} />
    </div>
  );
}

export default LoadingBarWrapper;
