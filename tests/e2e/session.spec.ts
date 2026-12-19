import { test, expect } from '@playwright/test';
import {readFile} from 'node:fs/promises';

for (const worker of [false,true]) test('draw, train, save, restore and continue, worker=' + worker, async ({page}) => {
  const dialogs:string[] = [];
  let completed = 0;
  page.on('console', msg => {
    if (msg.text().includes('Training completed in worker')) completed++;
  });
  page.on('dialog', async dialog => { dialogs.push(dialog.message()); await dialog.accept(); });
  await page.goto('./');
  await page.waitForFunction(()=>document.body.innerText.includes('Ready...'));
  await page.getByText('Draw',{exact:true}).click();
  const canvas = page.getByLabel('Drawing canvas for image samples');
  await canvas.scrollIntoViewIfNeeded();
  for(const label of [0,1]){
    const box = (await canvas.boundingBox())!;
    await page.mouse.move(box.x+35,box.y+40+label*100);
    await page.mouse.down();
    await page.mouse.move(box.x+200,box.y+120+label*100,{steps:8});
    await page.mouse.up();
    await page.getByText('Add as Class '+label,{exact:true}).click();
    await page.getByText('Clear Canvas',{exact:true}).click();
  }
  await page.locator('#batchSize').press('Home');
  const train=page.getByRole('button',{name:'Train',exact:true});
  if(worker) await page.getByLabel(/Train in a CPU worker/).check();
  await train.click();
  await expect(page.getByText('Training Complete!',{exact:true})).toBeVisible({timeout:15000});
  async function save(){
    const download=page.waitForEvent('download');
    await page.locator('[aria-label^="Save complete"]').click();
    return readFile(await (await download).path());
  }
  const prediction = page.getByLabel("Last prediction");
  await expect(prediction).toContainText("Class");
  const expected = await prediction.textContent();
  const first=await save();
  expect(completed).toBe(worker ? 1 : 0);
  expect(JSON.parse(first.toString()).modelWeights.length).toBeGreaterThan(0);
  expect((await save()).equals(first)).toBe(true);
  await page.reload();
  await page.getByText('Ready...',{exact:true}).waitFor();
  const chooser=page.waitForEvent('filechooser');
  await page.locator('[aria-label^="Load complete"]').click();
  await (await chooser).setFiles({name:'sample.json',mimeType:'application/json',buffer:first});
  await expect.poll(()=>dialogs.at(-1)).toContain('weights restored');
  await expect(prediction).toHaveText(expected!);
  expect(JSON.parse((await save()).toString()).modelWeights).toEqual(JSON.parse(first.toString()).modelWeights);
  if(worker) await page.getByLabel(/Train in a CPU worker/).check();
  await train.click();
  await expect(page.getByText('Training Complete!',{exact:true})).toBeVisible({timeout:15000});
  expect(completed).toBe(worker ? 2 : 0);
});

test('bundled example session restores', async ({page}) => {
  const dialogs:string[] = [];
  page.on('dialog', async dialog => { dialogs.push(dialog.message()); await dialog.accept(); });
  await page.goto('./');
  await page.getByText('Ready...', {exact:true}).waitFor();
  const chooser = page.waitForEvent('filechooser');
  await page.locator('[aria-label^="Load complete"]').click();
  await (await chooser).setFiles('docs/example_session_with_weights.json');
  await expect.poll(()=>dialogs.at(-1)).toContain('weights restored');
  await expect(page.getByLabel("Last prediction")).toContainText("Class");
});
