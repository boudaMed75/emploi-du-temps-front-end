import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function CreateFormPage({
  title,
  subtitle,
  backButton = true,
  initialFormData,
  formSections,
  validationSchema,
  createFunction,
  successRedirect,
  listPath
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const form = useForm({
    resolver: validationSchema ? zodResolver(validationSchema) : undefined,
    defaultValues: initialFormData
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await createFunction(data);
      if (successRedirect) {
        navigate(successRedirect);
      } else if (listPath) {
        setTimeout(() => navigate(listPath), 2000);
      } else {
        form.reset();
      }
    } catch (err) {
      console.error("Erreur lors de la soumission:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const goBack = () => navigate(-1);

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
      </div>

      <Card className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {formSections.map((section, index) => (
              <div key={index} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">{section.title}</h3>
                  {section.description && (
                    <p className="text-sm text-muted-foreground">{section.description}</p>
                  )}
                </div>

                <div className={`grid grid-cols-1 ${section.columns === 2 ? 'md:grid-cols-2' : ''} gap-6`}>
                  {section.fields.map((field) => (
                    <FormField
                      key={field.name}
                      control={form.control}
                      name={field.name}
                      render={({ field: formField }) => {
                        switch (field.type) {
                          case 'text':
                          case 'number':
                          case 'email':
                          case 'password':
                          case 'time':
                            return (
                              <FormItem className={`space-y-2 ${field.className}`}>
                                <FormLabel>
                                  {field.label}{field.required && '*'}
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    required={field.required}
                                    min={field.min}
                                    max={field.max}
                                    step={field.step}
                                    className="px-4 py-3"
                                    {...formField}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          
                          case 'textarea':
                            return (
                              <FormItem className={`space-y-2 ${field.className || 'col-span-2'}`}>
                                <FormLabel>
                                  {field.label}{field.required && '*'}
                                </FormLabel>
                                <FormControl>
                                  <Textarea
                                    rows={field.rows || 4}
                                    placeholder={field.placeholder}
                                    required={field.required}
                                    className="px-4 py-3"
                                    {...formField}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          
                          case 'date':
                            return (
                              <FormItem className={`space-y-2 ${field.className}`}>
                                <FormLabel>
                                  {field.label}{field.required && '*'}
                                </FormLabel>
                                <FormControl>
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <Button
                                        variant="outline"
                                        className="w-full justify-start text-left font-normal px-4 py-3"
                                      >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {formField.value ? (
                                          format(new Date(formField.value), 'PPP')
                                        ) : (
                                          <span>Choisir une date</span>
                                        )}
                                      </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-2">
                                      <Calendar
                                        mode="single"
                                        selected={formField.value ? new Date(formField.value) : undefined}
                                        onSelect={formField.onChange}
                                        initialFocus
                                      />
                                    </PopoverContent>
                                  </Popover>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          
                          case 'select':
                            return (
                              <FormItem className={`space-y-2 ${field.className}`}>
                                <FormLabel>
                                  {field.label}{field.required && '*'}
                                </FormLabel>
                                <FormControl>
                                  <Select
                                    value={formField.value}
                                    onValueChange={formField.onChange}
                                    required={field.required}
                                  >
                                    <SelectTrigger className="px-4 py-3">
                                      <SelectValue placeholder={field.placeholder || "Sélectionner..."} />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {field.options.map(option => (
                                        <SelectItem key={option.value} value={option.value}>
                                          {option.label}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          
                          case 'checkbox':
                            return (
                              <FormItem className={`flex items-center space-x-3 ${field.className} p-2`}>
                                <FormControl>
                                  <Checkbox
                                    checked={formField.value || false}
                                    onCheckedChange={formField.onChange}
                                    className="h-5 w-5"
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {field.label}
                                </FormLabel>
                                <FormMessage />
                              </FormItem>
                            );
                          
                          default:
                            return field.customRender 
                              ? field.customRender({ form: form, field: formField }) 
                              : null;
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-end gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={goBack}
                disabled={isSubmitting}
                className="px-6 py-3"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3"
              >
                {isSubmitting ? 'En cours...' : 'Créer'}
              </Button>
            </div>
          </form>
        </Form>
      </Card>
    </div>
  );
}