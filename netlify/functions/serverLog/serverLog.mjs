// This function demonstrates how to handle errors gracefully and log them for debugging.

// Make sure your Netlify Functions are placed in a folder named `netlify/functions`
// or whatever directory you've configured in your `netlify.toml` file.

export default async (request, context) => {
  try {
    // We are deliberately causing an error to demonstrate the logging.
    // In a real application, this might be a failed database connection,
    // a third-party API call that returned an unexpected format, etc.
    const url = new URL(request.url);
    const subject = url.searchParams.get('name');

    // Example of a conditional error check
    if (!subject) {
      throw new Error('The "name" query parameter is missing!');
    }

    // A simulated error to test the catch block.
    // Uncomment the next line to see the error in action:
    // throw new Error("This is a simulated Next.js server-side error.");
    
    // If the code runs without issues, return a successful response.
    return new Response(`Hello ${subject || 'World'}`, { status: 200 });

  } catch (error) {
    // IMPORTANT: Log the full error to the console.
    // Netlify will automatically capture this and display it in your
    // function logs on your site's dashboard, providing the full stack trace.
    console.error("An error occurred in the Netlify function:");
    console.error(error);

    // Return a generic, safe error message to the client.
    // Avoid sending detailed error messages to the front-end for security reasons.
    return new Response('An internal server error occurred.', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }
};
