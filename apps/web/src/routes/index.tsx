import { Route } from '@solidjs/router';
import { Suspense } from 'solid-js';
import Home from '../pages/Home';

const Routes = () => (
    <Suspense fallback={<div class="loading-spinner">Loading...</div>}>
        <Route path="/" component={Home} />
    </Suspense>
)

export default Routes;