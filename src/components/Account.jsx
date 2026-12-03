import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react';

export default function Account() {
  return (
    <>
      <Show when="signed-out">
        <SignInButton mode="modal"><button type="button" className="link">Sign in</button></SignInButton>
        <SignUpButton mode="modal"><button type="button" className="link">Sign up</button></SignUpButton>
      </Show>
      <Show when="signed-in"><UserButton /></Show>
    </>
  );
}
