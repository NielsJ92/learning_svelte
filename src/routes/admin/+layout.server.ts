import { redirect, type RequestEvent } from '@sveltejs/kit';

export async function load({ locals }: RequestEvent) {
	if (locals.user?.role != 'admin') {
		throw redirect(302, '/');
	}
	return {};
}
