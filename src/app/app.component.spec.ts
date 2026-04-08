import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('should create the app', () => {
    const app = new AppComponent();

    expect(app).toBeTruthy();
  });

  it('should expose the app title', () => {
    const app = new AppComponent();

    expect(app['title']).toEqual('Modern Angular Blog');
  });
});
