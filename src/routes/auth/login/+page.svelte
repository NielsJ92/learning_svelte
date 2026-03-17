<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '$lib/auth-client';
	import { resolve } from '$app/paths';
	import { get_user } from '../../user.remote';
	console.log('page hit');
	let error = $state('');
	async function login(e: Event) {
		e.preventDefault();
		const form = e.target as HTMLFormElement;
		const email = form.email.value;
		const password = form.password.value;

		if (!email || !password) {
			error = 'All fields are required';
			return;
		}

		await authClient.signIn.email(
			{
				email: email,
				password: password
			},
			{
				onSuccess: async () => {
					//Do on success
					get_user().refresh();
					goto(resolve('/'));
				},
				onError: (ctx) => {
					console.error(ctx.error);
					error = ctx.error.message;
				}
			}
		);
	}
</script>

<div class="box-1">
	<h1>Login</h1>
	<form onsubmit={login}>
		<div class="row">
			<label for="">
				Email:
				<input required type="email" id="email" />
			</label>
		</div>

		<div class="row">
			<label for="">
				Password:
				<input required type="password" id="password" />
			</label>
		</div>

		{#if error}
			<p style:color="var(--red);">{error}</p>
		{/if}
		<button type="submit">Login</button>
	</form>
</div>

<p>
	Don't have an account? <a href={resolve('/auth/signup')}>Sign up</a>
</p>
