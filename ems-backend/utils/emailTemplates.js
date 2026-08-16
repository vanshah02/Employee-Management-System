export const taskAssignedEmail = (employeeName, task) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
  <h2 style="color: #10b981;">New Task Assigned</h2>
  <p>Hi <strong>${employeeName}</strong>,</p>
  <p>You have been assigned a new task. Here are the details:</p>
  <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Title</td><td style="padding: 8px;">${task.title}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Description</td><td style="padding: 8px;">${task.description}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Category</td><td style="padding: 8px;">${task.category}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Due Date</td><td style="padding: 8px;">${task.date}</td></tr>
  </table>
  <p style="margin-top: 20px; color: #6b7280;">Please log in to the EMS portal to accept and begin your task.</p>
</div>
`

export const taskCompletedEmail = (employeeName, task) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
  <h2 style="color: #3b82f6;">Task Completed ✅</h2>
  <p><strong>${employeeName}</strong> has marked a task as <strong style="color: #10b981;">Completed</strong>.</p>
  <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Title</td><td style="padding: 8px;">${task.title}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Category</td><td style="padding: 8px;">${task.category}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Due Date</td><td style="padding: 8px;">${task.date}</td></tr>
  </table>
</div>
`

export const taskFailedEmail = (employeeName, task) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
  <h2 style="color: #ef4444;">Task Failed ❌</h2>
  <p><strong>${employeeName}</strong> has marked a task as <strong style="color: #ef4444;">Failed</strong>.</p>
  <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Title</td><td style="padding: 8px;">${task.title}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Category</td><td style="padding: 8px;">${task.category}</td></tr>
    <tr><td style="padding: 8px; font-weight: bold; background: #f3f4f6;">Due Date</td><td style="padding: 8px;">${task.date}</td></tr>
  </table>
</div>
`

export const passwordResetEmail = (name, resetURL) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
  <h2 style="color: #f59e0b;">Password Reset Request</h2>
  <p>Hi <strong>${name}</strong>,</p>
  <p>You requested a password reset. Click the button below. This link expires in <strong>15 minutes</strong>.</p>
  <a href="${resetURL}" style="display: inline-block; margin-top: 15px; padding: 12px 24px; background-color: #10b981; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
    Reset Password
  </a>
  <p style="margin-top: 20px; color: #6b7280;">If you did not request this, ignore this email.</p>
</div>
`