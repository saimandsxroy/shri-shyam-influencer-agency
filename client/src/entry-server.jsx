import { PassThrough } from 'stream';
import ReactDOMServer from 'react-dom/server';
import App from './App';

export async function render() {
  return new Promise((resolve, reject) => {
    let html = '';
    const stream = new PassThrough();
    stream.setEncoding('utf8');
    stream.on('data', (chunk) => {
      html += chunk;
    });
    stream.on('end', () => resolve(html));
    stream.on('error', reject);

    const { pipe } = ReactDOMServer.renderToPipeableStream(<App />, {
      onAllReady() {
        pipe(stream);
      },
      onShellError(err) {
        reject(err);
      },
      onError(err) {
        console.error('SSR render warning/error:', err);
      },
    });
  });
}
