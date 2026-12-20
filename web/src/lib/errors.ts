export function redactSecrets(input: string, secrets: string[]): string {
  let out = input;
  for (const secret of secrets) {
    if (secret && secret.length >= 6) {
      out = out.split(secret).join('[REDACTED]');
    }
  }
  return out;
}

export function parseSupabaseError(error: unknown, fallbackMessage = 'حدث خطأ أثناء الاتصال بالخادم.'): string {
  if (!error) return fallbackMessage;

  const obj = typeof error === 'object' ? (error as Record<string, unknown>) : null;
  const code = typeof obj?.code === 'string' ? obj.code : '';
  const status = typeof obj?.status === 'number' ? obj.status : undefined;
  const rawMessage =
    (typeof obj?.message === 'string' && obj.message) ||
    (typeof obj?.error_description === 'string' && obj.error_description) ||
    (error instanceof Error ? error.message : '') ||
    (typeof error === 'string' ? error : '');

  if (code === '42501' || rawMessage.toLowerCase().includes('permission denied')) {
    return `تم رفض الوصول وفق صلاحيات قاعدة البيانات (RLS / GRANT): ${rawMessage}`;
  }
  if (rawMessage.toLowerCase().includes('invalid login credentials')) {
    return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
  }
  if (rawMessage.toLowerCase().includes('email not confirmed')) {
    return 'يرجى تأكيد بريدك الإلكتروني أولاً قبل تسجيل الدخول.';
  }
  if (rawMessage.toLowerCase().includes('user already registered')) {
    return 'هذا البريد الإلكتروني مسجل مسبقاً. يمكنك تسجيل الدخول أو استعادة كلمة المرور.';
  }
  if (rawMessage.toLowerCase().includes('rate limit') || status === 429) {
    return 'تم إرسال عدد كبير من الطلبات. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.';
  }
  if (status === 401) {
    return 'يرجى تسجيل الدخول للمتابعة.';
  }
  if (status === 403) {
    return 'ليس لديك صلاحية تنفيذ هذا الإجراء وفق سياسات RLS.';
  }
  if (rawMessage.trim().length > 0) {
    return rawMessage;
  }
  return fallbackMessage;
}
