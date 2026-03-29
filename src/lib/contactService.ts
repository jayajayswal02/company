import { supabase } from './supabase';

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

/**
 * Submit a contact form to Supabase
 */
export const submitContactForm = async (data: ContactSubmission) => {
  try {
    const { data: result, error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          company: data.company || null,
          subject: data.subject,
          message: data.message,
          created_at: new Date(),
          status: 'new'
        }
      ])
      .select();

    if (error) {
      console.error('Error submitting contact form:', error);
      throw new Error(error.message);
    }

    return { success: true, data: result };
  } catch (error) {
    console.error('Contact submission error:', error);
    throw error;
  }
};

/**
 * Get all contact submissions (admin only)
 */
export const getContactSubmissions = async () => {
  try {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching submissions:', error);
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error('Error fetching contact submissions:', error);
    throw error;
  }
};

/**
 * Update contact submission status
 */
export const updateSubmissionStatus = async (id: string, status: 'new' | 'read' | 'resolved') => {
  try {
    const { data, error } = await supabase
      .from('contact_submissions')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) {
      console.error('Error updating submission:', error);
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error('Error updating submission status:', error);
    throw error;
  }
};

/**
 * Delete a contact submission
 */
export const deleteContactSubmission = async (id: string) => {
  try {
    const { error } = await supabase
      .from('contact_submissions')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting submission:', error);
      throw new Error(error.message);
    }

    return { success: true };
  } catch (error) {
    console.error('Error deleting submission:', error);
    throw error;
  }
};
