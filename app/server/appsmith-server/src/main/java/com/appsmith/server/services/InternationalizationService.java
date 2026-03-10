package com.appsmith.server.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.stereotype.Service;

import java.util.Locale;

/**
 * Service for handling internationalization (i18n) in the backend.
 * Provides methods to retrieve localized messages based on the current locale.
 */
@Service
public class InternationalizationService {

    private final MessageSource messageSource;

    @Autowired
    public InternationalizationService(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    /**
     * Get a localized message using the current locale from LocaleContextHolder.
     *
     * @param key  the message key
     * @param args arguments for message formatting
     * @return the localized message
     */
    public String getMessage(String key, Object... args) {
        return messageSource.getMessage(key, args, key, LocaleContextHolder.getLocale());
    }

    /**
     * Get a localized message using a specific locale.
     *
     * @param key    the message key
     * @param locale the specific locale
     * @param args   arguments for message formatting
     * @return the localized message
     */
    public String getMessage(String key, Locale locale, Object... args) {
        return messageSource.getMessage(key, args, key, locale);
    }

    /**
     * Get a localized message with a default value if the key is not found.
     *
     * @param key            the message key
     * @param defaultMessage the default message to return if key is not found
     * @param args           arguments for message formatting
     * @return the localized message or default message
     */
    public String getMessage(String key, String defaultMessage, Object... args) {
        return messageSource.getMessage(key, args, defaultMessage, LocaleContextHolder.getLocale());
    }

    /**
     * Get a localized message with a default value using a specific locale.
     *
     * @param key            the message key
     * @param defaultMessage the default message to return if key is not found
     * @param locale         the specific locale
     * @param args           arguments for message formatting
     * @return the localized message or default message
     */
    public String getMessage(String key, String defaultMessage, Locale locale, Object... args) {
        return messageSource.getMessage(key, args, defaultMessage, locale);
    }

    /**
     * Check if a message key exists for the current locale.
     *
     * @param key the message key
     * @return true if the key exists, false otherwise
     */
    public boolean hasMessage(String key) {
        try {
            String message = messageSource.getMessage(key, null, null, LocaleContextHolder.getLocale());
            return message != null && !message.equals(key);
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Check if a message key exists for a specific locale.
     *
     * @param key    the message key
     * @param locale the specific locale
     * @return true if the key exists, false otherwise
     */
    public boolean hasMessage(String key, Locale locale) {
        try {
            String message = messageSource.getMessage(key, null, null, locale);
            return message != null && !message.equals(key);
        } catch (Exception e) {
            return false;
        }
    }
}
