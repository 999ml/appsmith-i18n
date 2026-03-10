package com.appsmith.server.config;

import org.springframework.context.MessageSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.ResourceBundleMessageSource;
import org.springframework.web.server.i18n.AcceptHeaderLocaleContextResolver;
import org.springframework.web.server.i18n.LocaleContextResolver;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;

/**
 * Configuration for internationalization (i18n) support in Appsmith.
 * This configuration sets up MessageSource for handling multiple languages
 * and provides locale resolution for the application.
 *
 * Note: This uses Spring WebFlux (reactive) APIs, not Spring MVC.
 */
@Configuration
public class MessageSourceConfig {

    /**
     * Configures MessageSource for internationalization.
     * Supports multiple languages with fallback to English.
     */
    @Bean
    public MessageSource messageSource() {
        ResourceBundleMessageSource messageSource = new ResourceBundleMessageSource();

        // Set the base name for message properties files
        messageSource.setBasename("messages");

        // Set default encoding to UTF-8 to support international characters
        messageSource.setDefaultEncoding("UTF-8");

        // Use the message as default if no translation is found
        messageSource.setUseCodeAsDefaultMessage(true);

        // Don't cache messages to allow hot-reload during development
        // In production, Spring Boot will override this based on
        // spring.messages.cache-duration
        messageSource.setCacheSeconds(-1);

        return messageSource;
    }

    /**
     * Configures locale resolver to determine the user's preferred language.
     * Uses Accept-Language header from HTTP requests.
     *
     * Note: This uses WebFlux's LocaleContextResolver instead of MVC's
     * LocaleResolver.
     */
    @Bean
    public LocaleContextResolver localeContextResolver() {
        AcceptHeaderLocaleContextResolver localeResolver = new AcceptHeaderLocaleContextResolver();

        // Set supported locales
        List<Locale> supportedLocales = Arrays.asList(
                new Locale("en"), // English
                new Locale("zh"), // Chinese
                new Locale("fr"), // French
                new Locale("es"), // Spanish
                new Locale("de"), // German
                new Locale("ja"), // Japanese
                new Locale("ko"), // Korean
                new Locale("pt"), // Portuguese
                new Locale("ru"), // Russian
                new Locale("ar") // Arabic
                );
        localeResolver.setSupportedLocales(supportedLocales);

        // Set default locale to English
        localeResolver.setDefaultLocale(Locale.ENGLISH);

        return localeResolver;
    }
}
