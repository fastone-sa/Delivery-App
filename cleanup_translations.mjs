import fs from 'fs/promises';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';

const execAsync = promisify(exec);

const TRANSLATIONS_FILE_PATH = 'translations.json';
const CLEANED_TRANSLATIONS_FILE_PATH = 'cleaned_translations.json';

async function main() {
  try {
    console.log('Starting translation cleanup...');

    // Read the original file content
    const fileContent = await fs.readFile(TRANSLATIONS_FILE_PATH, 'utf-8');
    const translations = JSON.parse(fileContent);

    const englishKeys = Object.keys(translations.en);
    const usedKeys = new Set();

    console.log(`Found ${englishKeys.length} keys to check.`);

    for (const key of englishKeys) {
      // We need to be careful with keys that could be substrings of other words.
      // Grepping for `t('key')` or `"key"` is safer.
      const patterns = [`t('${key}')`, `t("${key}")`, `"${key}"`, `'${key}'`];
      let isUsed = false;
      for (const pattern of patterns) {
        try {
          const { stdout } = await execAsync(`grep -r "${pattern}" src`);
          // Filter out the definition in the translations file itself and any comments
          const usageLines = stdout.split('\n').filter(line =>
            line.trim() &&
            !line.startsWith(TRANSLATIONS_FILE_PATH) &&
            !line.includes('//')
          );
          if (usageLines.length > 0) {
            isUsed = true;
            break;
          }
        } catch (error) {
          // Grep returns an error if no lines are found, which is expected.
        }
      }

      // A fallback for keys used in different ways, like in object properties.
      // This is not perfect. A better approach would be static analysis.
      if (!isUsed) {
         try {
          const { stdout } = await execAsync(`grep -r "${key}:" src`);
           const usageLines = stdout.split('\n').filter(line =>
            line.trim() &&
            !line.startsWith(TRANSLATIONS_FILE_PATH) &&
            !line.includes('//')
          );
           if (usageLines.length > 0) {
             isUsed = true;
           }
         } catch(e) {}
      }

      if (isUsed) {
        usedKeys.add(key);
      } else {
        // Also check if the key is a title for a dialog, e.g., t(modal.view + 'Title')
        // This is a special case in this codebase.
        if (key.endsWith('Title')) {
            const modalView = key.replace('Title', '');
            try {
                const { stdout } = await execAsync(`grep -r "openModal('${modalView}')" src`);
                if (stdout.trim()) {
                    usedKeys.add(key);
                } else {
                   console.log(`Unused key found: ${key}`);
                }
            } catch(e) {}
        } else {
            console.log(`Unused key found: ${key}`);
        }
      }
    }

    console.log(`Found ${usedKeys.size} used keys.`);

    // Build the new translations object
    const newTranslations = {
      en: {},
      ar: {} // Assuming AR keys map 1-to-1
    };

    for (const key of usedKeys) {
      if (translations.en[key]) {
        newTranslations.en[key] = translations.en[key];
      }
      // For simplicity, let's assume Arabic keys exist if English ones do.
      // A more robust solution would check for ar keys existence.
      if (translations.ar && translations.ar[key]) {
         newTranslations.ar[key] = translations.ar[key];
      }
    }

    // Create the new file content
    const newFileContent = JSON.stringify(newTranslations, null, 2);

    // Write the cleaned object to a new file
    await fs.writeFile(CLEANED_TRANSLATIONS_FILE_PATH, newFileContent, 'utf-8');

    console.log(`Successfully cleaned up translations and saved to ${CLEANED_TRANSLATIONS_FILE_PATH}`);

  } catch (error) {
    console.error('An error occurred during cleanup:', error);
  }
}

main();
