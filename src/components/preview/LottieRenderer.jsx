import React from 'react';
import Lottie from 'lottie-react';

class LottieErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.animationData !== this.props.animationData && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] text-rose-600">
          Invalid Lottie animation data
        </div>
      );
    }
    return this.props.children;
  }
}

export default function LottieRenderer({ data, style }) {
  if (!data) return null;

  return (
    <LottieErrorBoundary animationData={data}>
      <div style={style} className="flex items-center justify-center overflow-hidden">
        <Lottie
          animationData={data}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </LottieErrorBoundary>
  );
}
