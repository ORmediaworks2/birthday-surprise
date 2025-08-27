'use server'

export async function submitAddress(formData: FormData) {
  const address = formData.get('address') as string
  
  if (!address || !address.trim()) {
    return { success: false, error: 'Address is required' }
  }

  if (address.trim().length < 10) {
    return { success: false, error: 'Please enter a complete address' }
  }

  try {
    // Your Google Apps Script URL
    const WEBHOOK_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec'
    
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        address: address.trim(),
        timestamp: new Date().toISOString()
      }),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    console.log('Address submitted successfully:', address)
    return { success: true, message: 'Address sent successfully!' }

  } catch (error) {
    console.error('Error submitting address:', error)
    return { 
      success: false, 
      error: 'Failed to submit address. Please try again.' 
    }
  }
}
