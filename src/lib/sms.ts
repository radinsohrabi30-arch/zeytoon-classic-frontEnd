type SmsTemplate = 'welcome' | 'birthday' | 'inactivity_10d';

interface SendSmsParams {
  receptor: string;
  template: SmsTemplate;
  tokens: {
    token: string;
    token2?: string;
    token3?: string;
  };
}

export async function sendClubSms({ receptor, template, tokens }: SendSmsParams) {
  const apiKey = process.env.SMS_API_KEY;

  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    console.log(`\n📩 [SMS Log] ---------------------------------`);
    console.log(`📱 گیرنده: ${receptor}`);
    console.log(`📋 قالب: ${template}`);
    console.log(`💬 متغیرها:`, tokens);
    console.log(`----------------------------------------------\n`);
    return { success: true, mock: true };
  }

  try {
    const params = new URLSearchParams({
      receptor,
      template,
      token: tokens.token,
      ...(tokens.token2 && { token2: tokens.token2 }),
      ...(tokens.token3 && { token3: tokens.token3 }),
    });

    const response = await fetch(
      `https://api.kavenegar.com/v1/${apiKey}/verify/lookup.json?${params.toString()}`,
      { method: 'POST' }
    );

    const data = await response.json();
    return { success: data.return?.status === 200, data };
  } catch (error) {
    console.error('SMS Send Error:', error);
    return { success: false, error };
  }
}
