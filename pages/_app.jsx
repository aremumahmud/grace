import '../src/styles/global.css';
import RootLayout from '../src/layouts/RootLayout.jsx';

export default function App({ Component, pageProps }) {
  return (
    <RootLayout>
      <Component {...pageProps} />
    </RootLayout>
  );
}
