// Copyright 2026 The Oppia Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS-IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * @fileoverview Topic manager utility file.
 */
import {Page, ElementHandle, Locator, expect} from '@playwright/test';
import {BaseUser} from '../common/playwright-utils';
import testConstants from '../common/test-constants';
import {showMessage} from '../common/show-message';
import {NavigationUtils} from '../common/navigation-utils';

const classroomAdminUrl = testConstants.URLs.ClassroomAdmin;
const curriculumAdminThumbnailImage =
  testConstants.data.curriculumAdminThumbnailImage;

const createQuestionButton = 'div.e2e-test-create-question';
const textStateEditSelector = 'div.e2e-test-state-edit-content';
const richTextAreaField = 'div.e2e-test-rte';
const saveContentButton = 'button.e2e-test-save-state-content';
const addInteractionButton = 'button.e2e-test-open-add-interaction-modal';
const interactionNumberInputButton =
  'div.e2e-test-interaction-tile-NumericInput';
const saveInteractionButton = 'button.e2e-test-save-interaction';
const interactionNameDiv = 'div.oppia-interaction-tile-name';
const responseRuleDropdown =
  'oppia-rule-type-selector.e2e-test-answer-description';
const equalsRuleButtonText = 'is equal to ...';
const answersInGroupAreCorrectToggle =
  'input.e2e-test-editor-correctness-toggle';
const floatTextField = '.e2e-test-rule-details .e2e-test-float-form-input';
const openAnswerGroupFeedBackEditor = 'i.e2e-test-open-feedback-editor';
const saveResponseButton = 'button.e2e-test-add-new-response';
const defaultFeedbackTab = 'a.e2e-test-default-response-tab';
const openOutcomeFeedBackEditor = 'div.e2e-test-open-outcome-feedback-editor';
const saveOutcomeFeedbackButton = 'button.e2e-test-save-outcome-feedback';
const addHintButton = 'button.e2e-test-oppia-add-hint-button';
const saveHintButton = 'button.e2e-test-save-hint';
const addSolutionButton = 'button.e2e-test-oppia-add-solution-button';
const answerTypeDropdown = 'select.e2e-test-answer-is-exclusive-select';
const submitAnswerButton = 'button.e2e-test-submit-answer-button';
const submitSolutionButton = 'button.e2e-test-submit-solution-button';
const solutionFloatTextField =
  'oppia-add-or-update-solution-modal .e2e-test-float-form-input';
const saveQuestionButton = 'button.e2e-test-save-question-button';
const mobileSkillSelector = 'span.e2e-test-mobile-skill-name';
const desktopSkillSelector = '.e2e-test-skill-description';
const skillsTab = 'a.e2e-test-skills-tab';
const skillEditorCollapsibleCard = '.e2e-test-skill-editor-collapsible-card';

const modalDiv = 'div.modal-content';
const mobileSaveTopicButton =
  'div.navbar-mobile-options .e2e-test-mobile-save-topic-button';
const mobileOptionsSelector = '.e2e-test-mobile-options-base';
const mobileTopicSelector = 'div.e2e-test-mobile-topic-name a';
const topicsTab = 'a.e2e-test-topics-tab';
const closeSaveModalButton = '.e2e-test-close-save-modal-button';
const desktopTopicSelector = 'a.e2e-test-topic-name';
const mobileSaveTopicDropdown =
  'div.navbar-mobile-options .e2e-test-mobile-save-topic-dropdown';
const mobilePublishTopicButton =
  'div.navbar-mobile-options .e2e-test-mobile-publish-topic-button';
const publishTopicButton = 'button.e2e-test-publish-topic-button';
const saveChangesMessageInput = 'textarea.e2e-test-commit-message-input';
const saveTopicButton = 'button.e2e-test-save-topic-button';
const saveStoryButton = 'button.e2e-test-save-story-button';
const mobileSaveStoryChangesButton =
  'div.navbar-mobile-options .e2e-test-mobile-save-changes';
const subtopicExpandHeaderSelector = '.e2e-test-show-subtopics-list';
const practiceTabToggle = '.e2e-test-toggle-practice-tab';

const addDiagnosticTestSkillButton =
  'button.e2e-test-add-diagnostic-test-skill';
const diagnosticTestSkillSelector =
  'select.e2e-test-diagnostic-test-skill-selector';
const addQuestionButton = 'button.e2e-test-create-question-button';
const desktopSkillQuestionTab = '.e2e-test-questions-tab';
const mobileSkillQuestionTab = '.e2e-test-mobile-questions-tab';
const mobileStoryDropdown = '.e2e-test-story-dropdown';
const addStoryButton = 'button.e2e-test-create-story-button';
const storyTitleField = 'input.e2e-test-new-story-title-field';
const storyUrlFragmentField =
  '.e2e-test-create-new-story-url-fragment-field .e2e-test-url-fragment-field';
const storyDescriptionField = 'textarea.e2e-test-new-story-description-field';
const storyPhotoBoxButton =
  'oppia-create-new-story-modal .e2e-test-photo-button';
const uploadPhotoButton = 'button.e2e-test-photo-upload-submit';
const photoUploadModal = 'edit-thumbnail-modal, oppia-image-uploader-modal';
const createStoryButton = 'button.e2e-test-confirm-story-creation-button';
const storyMetaTagInput = '.e2e-test-story-meta-tag-content-field';
const classroomTopicBoxSelector = '.e2e-test-classroom-topic-box';
const classroomTopicNameSelector = '.e2e-test-classroom-topic-name';
const matFormFieldSelector = 'mat-form-field';
const openTopicDropdownButton = '.e2e-test-add-topic-to-classroom-button';
const topicDropDownFormField = '.e2e-test-classroom-category-dropdown';
const topicSelector = '.e2e-test-classroom-topic-selector-choice';
const addTopicFormFieldInput =
  '.mat-select-search-input:not(.mat-select-search-hidden)';
const classroomTileNameSpan = '.e2e-test-classroom-tile-name';
const saveClassroomButton = '.e2e-test-save-classroom-config-button';
const classroomTileSelector = '.e2e-test-classroom-tile';
const editClassroomConfigButton = '.e2e-test-edit-classroom-config-button';
const closeClassroomConfigButton = '.e2e-cancel-classroom-changes';
const subtopicNameSelector = '.e2e-test-subtopic-name';
const subtopicReassignHeader = 'div.subtopic-reassign-header';
const assignSubtopicButton = '.e2e-test-assign-subtopic';
const editSkillItemSelector = 'i.e2e-test-skill-item-edit-btn';
const confirmSkillAssignationButton =
  'button.e2e-test-skill-assign-subtopic-confirm';
const changeSubtopicAssignmentModal =
  '.oppia-change-subtopic-assignment-modal div.modal-content';
const mobileSaveStoryChangesDropdown =
  'div.navbar-mobile-options .e2e-test-mobile-changes-dropdown';
const mobilePublishStoryButton =
  'div.navbar-mobile-options .e2e-test-mobile-publish-button';
const addChapterButton = 'button.e2e-test-add-chapter-button';
const newChapterTitleField = 'input.e2e-test-new-chapter-title-field';
const newChapterExplorationIdField = 'input.e2e-test-chapter-exploration-input';
const newChapterPhotoBoxButton =
  '.e2e-test-chapter-input-thumbnail .e2e-test-photo-button';
const mobileChapterCollapsibleCard = '.e2e-test-mobile-add-chapter';
const createChapterButton = 'button.e2e-test-confirm-chapter-creation-button';
const publishStoryButton = 'button.e2e-test-publish-story-button';
const unpublishStoryButton = 'button.e2e-test-unpublish-story-button';
const skillDescriptionField = 'input.e2e-test-new-skill-description-field';
const skillReviewMaterialHeader = 'div.e2e-test-open-concept-card';
const addSkillButton = 'button.e2e-test-add-skill-button';
const confirmSkillCreationButton =
  'button.e2e-test-confirm-skill-creation-button';
const topicNameField = 'input.e2e-test-new-topic-name-field';
const topicUrlFragmentField =
  '.e2e-test-new-topic-url-fragment-field .e2e-test-url-fragment-field';
const topicWebFragmentField = 'input.e2e-test-new-page-title-fragm-field';
const topicDescriptionField = 'textarea.e2e-test-new-topic-description-field';
const createTopicButton = 'button.e2e-test-confirm-topic-creation-button';
const topicMetaTagInput = '.e2e-test-topic-meta-tag-content-field';
const subtopicPhotoBoxButton =
  '.e2e-test-subtopic-thumbnail .e2e-test-photo-button';
const addSubtopicButton = 'button.e2e-test-add-subtopic-button';
const subtopicTitleField = 'input.e2e-test-subtopic-title-field';
const subtopicUrlFragmentField =
  '.e2e-test-create-new-subtopic .e2e-test-url-fragment-field';
const subtopicDescriptionEditorToggle = 'div.e2e-test-show-schema-editor';
const createSubtopicButton = '.e2e-test-confirm-subtopic-creation-button';
const photoBoxButton = 'div.e2e-test-photo-button';
const createNewTopicButton = '.e2e-test-create-topic-button';
const createNewTopicMobileButton = '.e2e-test-create-topic-mobile-button';
const insertWorkedExampleButton = '.cke_button__oppiaworkedexample';
const editWorkedExampleModalQuestionRte =
  '.e2e-test-arg-editor-inner-0 .e2e-test-rte';
const editWorkedExampleModalAnswerRte =
  '.e2e-test-arg-editor-inner-1 .e2e-test-rte';
const rteComponentSaveButton = '.e2e-test-close-rich-text-component-editor';
const subtopicStudyGuideHeadingField =
  '.e2e-test-new-subtopic-study-guide-section-heading-field';
const subtopicStudyGuideContentField =
  '.e2e-test-create-subtopic-page-content-rich-text-editor';
const showStudyGuideSectionsList = '.e2e-test-show-study-guide-sections-list';
const addStudyGuideSectionButton = '.e2e-test-add-study-guide-section';
const addStudyGuideSectionModalHeading =
  '.e2e-test-add-study-guide-section-modal-heading-field';
const addStudyGuideSectionModalContent =
  '.e2e-test-add-study-guide-section-modal-content-field';
const addStudyGuideSectionModalSaveButton =
  '.e2e-test-add-study-guide-section-modal-save-button';
const studyGuideSectionTileSelector = (sectionIndex: number): string =>
  `.e2e-test-study-guide-section-${sectionIndex}`;

const storyRowSelector = 'tr.e2e-test-story-list-item';
const storyTitleInListSelector = '.e2e-test-story-title';
const deleteStoryButtonSelector = '.e2e-test-delete-story-button';
const addNewSkillButton = '.e2e-test-create-skill-button-circle';
const createNewSkillMobileButton =
  '.e2e-test-mobile-create-skill-button-secondary';

const storyTitleInStoryEditorSelector = '.e2e-test-story-title-field';
const storyDescriptionInStoryEditorSelector =
  '.e2e-test-story-description-field';
const storyUrlFragmentInStoryEditorSelector = '.e2e-test-url-fragment-field';
const chapterPreviewContainerSelector = '.e2e-test-thumbnail-container';
const thumbnailTitleSelector = '.e2e-test-thumbnail-title';
const thumbnailDescriptionSelector = '.e2e-test-thumbnail-description';

const storyEditorContainerSelector = '.e2e-test-story-editor';
const chapterTitleSelector = '.e2e-test-chapter-title';
const chapterEditorContainerSelector = '.e2e-test-chapter-editor';
const showChapterPreviewButton = '.show-chapter-preview-button';
const newChapterErrorMessageSelector =
  '.acceptance-restricted-interaction-error';
const explorationAlreadyInStorySelector = '.e2e-test-invalid-exp-id';
const mobileCollapsibleCardHeaderSelector =
  '.oppia-mobile-collapsible-card-header';

const showDiscardOptionButtonSelector = '.e2e-test-show-discard-option';
const discardStoryChangesButtonSelector = '.e2e-test-discard-story-changes';
const chapterEditOptionsSelector = '.e2e-test-edit-options';
const moveChapterUpButtonSelector = '.e2e-test-move-chapter-up-button';
const moveChapterDownButtonSelector = '.e2e-test-move-chapter-down-button';
// Each chapter in the story editor is a CDK drag item.
const draggableChapterSelector = '.cdk-drag';

// Chapter editor.
const chapterTitleField = '.e2e-test-chapter-title-field';
const chapterDescriptionField = '.e2e-test-add-chapter-description';
const chapterOutlineCardHeaderSelector =
  '.e2e-test-add-chapter-outline .oppia-mobile-collapsible-card-header';
const chapterOutlineEditorContainer =
  '.e2e-test-chapter-outline-editor-container';
const nodeOutlineSaveButton = '.e2e-test-node-outline-save-button';
const chapterThumbnailButton =
  '.e2e-test-story-node-thumbnail .e2e-test-photo-button';
const resetThumbnailButtonSelector = '.e2e-test-thumbnail-reset-button';
const addPrerequisiteSkillButton = '.e2e-test-add-prerequisite-skill';
const addAcquiredSkillButton = '.e2e-test-add-acquired-skill';
const prerequisiteSkillCardSelector =
  '.e2e-test-prerequisite-skill-description-card';
const prerequisiteSkillMobileCardSelector =
  '.e2e-test-mobile-prerequisite-skill-description-card';
const acquiredSkillCardSelector = '.e2e-test-acquired-skill-description-card';
const acquiredSkillMobileCardSelector =
  '.e2e-test-mobile-acquired-skill-description-card';
const removePrerequisiteSkillButtonSelector =
  '.e2e-test-remove-prerequisite-skill';
const removeAcquiredSkillButtonSelector = '.e2e-test-remove-acquired-skill';
// Skill selector modal.
const skillNameInputSelector = '.e2e-test-skill-name-input';
const skillSelectionItemSelector = '.e2e-test-skill-selection-item';
const radioContainerSelector = '.mat-radio-container';
const confirmSkillSelectionButtonSelector =
  '.e2e-test-confirm-skill-selection-button';
// Story editor warnings.
const warningsIndicatorContainerSelector = '.oppia-editor-warnings-indicator';
const warningIndicatorSelector = '.e2e-test-warning-indicator';
const warningTextSelector = '.e2e-test-warnings-text';

export class TopicManager extends BaseUser {
  /**
   * Adds an acquired skill to the chapter that is open in the chapter editor.
   * @param {string} skillName - The name of the skill to add.
   */
  async addAcquiredSkill(skillName: string): Promise<void> {
    await this.expectElementToBeVisible(chapterEditorContainerSelector);
    await this.expandChapterSkillsSectionInMobile('Acquired Skills');
    // The page has one button for desktop view and one for mobile view.
    const addButton = this.page
      .locator(`${addAcquiredSkillButton}:visible`)
      .first();
    await addButton.scrollIntoViewIfNeeded();
    await addButton.click();
    await this.selectSkillInSkillSelectorModal(skillName);
  }

  /**
   * Create a basic algebra question in the skill editor page.
   * @param {string} skillName The name of the skill to which the question will be added.
   */
  async addBasicAlgebraQuestionToSkill(skillName: string): Promise<void> {
    await this.openSkillEditor(skillName);
    await this.clickOnElementWithSelector(createQuestionButton);
    await this.clickOnElementWithSelector(textStateEditSelector);
    await this.expectElementToBeVisible(richTextAreaField);
    await this.typeInInputField(richTextAreaField, 'Add 1+2');
    await this.expectElementToBeVisible(`${saveContentButton}:not([disabled])`);
    await this.clickOnElementWithSelector(saveContentButton);

    await this.clickOnElementWithSelector(addInteractionButton);
    await this.expectElementToBeVisible(interactionNumberInputButton);

    await this.clickOnElementWithSelectorAndText(
      interactionNameDiv,
      'Number Input'
    );

    await this.clickOnElementWithSelector(saveInteractionButton);
    await this.expectElementToBeVisible(
      'oppia-add-answer-group-modal-component'
    );
    await this.clickOnElementWithSelector(responseRuleDropdown);
    await this.clickOnElementWithText(equalsRuleButtonText);
    await this.typeInInputField(floatTextField, '3');
    await this.clickOnElementWithSelector(answersInGroupAreCorrectToggle);
    await this.clickOnElementWithSelector(openAnswerGroupFeedBackEditor);
    await this.typeInInputField(richTextAreaField, 'Good job!');
    await this.clickOnElementWithSelector(saveResponseButton);
    await this.expectElementToBeVisible(modalDiv, false);

    await this.clickOnElementWithSelector(defaultFeedbackTab);
    await this.clickOnElementWithSelector(openOutcomeFeedBackEditor);
    await this.clickOnElementWithSelector(richTextAreaField);
    await this.typeInInputField(richTextAreaField, 'The answer is 3');
    await this.clickOnElementWithSelector(saveOutcomeFeedbackButton);

    await this.clickOnElementWithSelector(addHintButton);
    await this.expectElementToBeVisible(modalDiv);
    await this.typeInInputField(richTextAreaField, '3');
    await this.clickOnElementWithSelector(saveHintButton);
    await this.expectElementToBeVisible(modalDiv, false);

    await this.clickOnElementWithSelector(addSolutionButton);
    await this.expectElementToBeVisible(modalDiv);
    await this.expectElementToBeVisible(answerTypeDropdown);
    await this.select(answerTypeDropdown, 'The only');
    await this.expectElementToBeVisible(solutionFloatTextField);
    await this.typeInInputField(solutionFloatTextField, '3');
    await this.expectElementToBeVisible(
      `${submitAnswerButton}:not([disabled])`
    );
    await this.clickOnElementWithSelector(submitAnswerButton);
    await this.typeInInputField(richTextAreaField, '1+2 is 3');
    await this.expectElementToBeVisible(
      `${submitSolutionButton}:not([disabled])`
    );
    await this.clickOnElementWithSelector(submitSolutionButton);
    await this.expectElementToBeVisible(modalDiv, false);

    await this.clickOnElementWithSelector(saveQuestionButton);

    await this.waitForNetworkIdle();
    await this.expectElementToBeVisible(modalDiv, false);
  }

  /**
   * Create a chapter for a certain story.
   * @param {string} chapterName The name of the chapter to be created.
   * @param {string} explorationId The ID of the exploration to be added to the chapter.
   */
  async addChapter(chapterName: string, explorationId: string): Promise<void> {
    await this.addChapterWithoutSaving(chapterName, explorationId);
    await this.clickOnElementWithSelector(createChapterButton);
    await this.expectElementToBeVisible(modalDiv, false);
    showMessage(`Chapter ${chapterName} is created.`);
  }

  /**
   * Fills in the "new chapter" modal of a story, without clicking on
   * "Create Chapter".
   * @param {string} chapterName - The name of the chapter.
   * @param {string} explorationId - The ID of the chapter's exploration.
   * @param {string} storyName - If given, opens this story first.
   * @param {string} topicName - If given, opens this topic first.
   */
  async addChapterWithoutSaving(
    chapterName: string,
    explorationId: string,
    storyName?: string,
    topicName?: string
  ): Promise<void> {
    if (storyName) {
      await this.openStoryEditor(storyName, topicName);
    }

    if (this.isViewportAtMobileWidth()) {
      await this.waitForStaticAssetsToLoad();
      const addChapterButtonElement = await this.page.$(addChapterButton);
      if (!addChapterButtonElement) {
        await this.clickOnElementWithSelector(mobileChapterCollapsibleCard);
      }
    }
    await this.expectElementToBeVisible(addChapterButton);
    await this.clickOnElementWithSelector(addChapterButton);
    await this.typeInInputField(newChapterTitleField, chapterName);
    await this.typeInInputField(newChapterExplorationIdField, explorationId);

    await this.clickOnElementWithSelector(newChapterPhotoBoxButton);
    await this.uploadFile(curriculumAdminThumbnailImage);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);

    await this.expectElementToBeVisible(photoUploadModal, false);
  }

  /**
   * Adds a prerequisite skill to the chapter that is open in the chapter
   * editor.
   * @param {string} skillName - The name of the skill to add.
   */
  async addPrerequisiteSkill(skillName: string): Promise<void> {
    await this.expectElementToBeVisible(chapterEditorContainerSelector);
    await this.expandChapterSkillsSectionInMobile('Prerequisite Skills');
    // The page has one button for desktop view and one for mobile view.
    const addButton = this.page
      .locator(`${addPrerequisiteSkillButton}:visible`)
      .first();
    await addButton.scrollIntoViewIfNeeded();
    await addButton.click();
    await this.selectSkillInSkillSelectorModal(skillName);
  }

  /**
   * Adds a prerequisite topic to a topic in a classroom.
   * @param {string} topicName The name of the topic.
   * @param {string} prerequisiteTopicName The name of the prerequisite topic.
   */
  async addPrerequisiteTopicForATopicInClassroom(
    topicName: string,
    prerequisiteTopicName: string
  ): Promise<void> {
    const topicBox = await this.expectClassroomToContainTopic(topicName);

    const prerequisiteInputElement = await this.getElementInParent(
      matFormFieldSelector,
      topicBox
    );
    if (!prerequisiteInputElement) {
      throw new Error('Prerequisite input element not found');
    }
    await this.clickOnElement(prerequisiteInputElement);

    await this.selectMatOption(prerequisiteTopicName);
    await this.expectMatChipToBeVisible(prerequisiteTopicName);
  }

  /**
   * Add a skill for diagnostic test and then publish the topic.
   * Adding a skill to diagnostic test is necessary for publishing the topic.
   * @param {string} skillName The name of the skill to be added to the diagnostic test.
   * @param {string} topicName The name of the topic to which the skill will be added.
   */
  async addSkillToDiagnosticTest(
    skillName: string,
    topicName?: string
  ): Promise<void> {
    if (topicName) {
      await this.openTopicEditor(topicName);
    }
    await this.clickOnElementWithSelector(addDiagnosticTestSkillButton);
    await this.expectElementToBeVisible(diagnosticTestSkillSelector);
    await this.clickOnElementWithSelector(diagnosticTestSkillSelector);

    /**
     * We select the skill in the dropdown with this method because the event doesn't propagate
     * otherwise and no further changes are made to the DOM, even though the option is selected.
     */
    await this.page.evaluate(
      ({
        optionValue,
        selectElemSelector,
      }: {
        optionValue: string;
        selectElemSelector: string;
      }) => {
        const selectElem = document.querySelector(
          selectElemSelector
        ) as HTMLSelectElement | null;
        if (!selectElem) {
          console.error('Select element not found');
          return;
        }

        const option = Array.from(selectElem.options).find(
          opt => opt.textContent?.trim() === optionValue
        ) as HTMLOptionElement | undefined;
        if (!option) {
          console.error('Option not found');
          return;
        }

        option.selected = true;
        const event = new Event('change', {bubbles: true});
        selectElem.dispatchEvent(event);
      },
      {optionValue: skillName, selectElemSelector: diagnosticTestSkillSelector}
    );
    if (!topicName) {
      throw new Error('topicName is undefined');
    }
    await this.saveTopicDraft(topicName);
  }

  /**
   * Creates a new story with the given title, URL fragment, and topic name.
   * Note: This function only creates a story and does not add any chapters to it.
   * @param {string} storyTitle - The title of the story.
   * @param {string} storyUrlFragment - The URL fragment of the story.
   * @param {string} topicName - The name of the topic.
   * @param {string} metaTag - The meta tag of the story.
   * @param {string} photoURL - The URL of the photo of the story.
   */
  async addStoryToTopic(
    storyTitle: string,
    storyUrlFragment: string,
    topicName: string,
    metaTag: string = 'meta',
    photoURL: string = curriculumAdminThumbnailImage
  ): Promise<string> {
    await this.openTopicEditor(topicName);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(mobileStoryDropdown);
    }
    await this.clickOnElementWithSelector(addStoryButton);
    await this.typeInInputField(storyTitleField, storyTitle);
    await this.expectElementToBeVisible(storyUrlFragmentField);
    await this.typeInInputField(storyUrlFragmentField, storyUrlFragment);
    await this.typeInInputField(
      storyDescriptionField,
      `Story creation description for ${storyTitle}.`
    );

    await this.clickOnElementWithSelector(storyPhotoBoxButton);
    await this.uploadFile(photoURL);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);

    await this.expectElementToBeVisible(photoUploadModal, false);
    await this.clickAndWaitForNavigation(createStoryButton, true);

    await this.expectElementToBeVisible(storyMetaTagInput);
    await this.page.focus(storyMetaTagInput);
    await this.typeInInputField(storyMetaTagInput, metaTag);
    await this.page.keyboard.press('Tab');
    await this.saveStoryDraft();

    const url = new URL(this.page.url());
    const pathSegments = url.pathname.split('/');
    const storyId = pathSegments[pathSegments.length - 1];
    showMessage(`Story ${storyTitle} is created.`);
    await this.waitForNetworkIdle();

    return storyId;
  }

  /**
   * Function for adding a topic to a classroom.
   * @param {string} classroomName - The name of the classroom.
   * @param {string} topicName - The name of the topic.
   * @param {string[]} prerequisiteTopics - The prerequisite topics of the topic.
   */
  async addTopicToClassroom(
    classroomName: string,
    topicName: string,
    prerequisiteTopics: string[] = []
  ): Promise<void> {
    await this.navigateToClassroomAdminPage();
    await this.editClassroom(classroomName);

    await this.clickOnElementWithSelector(openTopicDropdownButton);
    await this.clickOnElementWithSelector(topicDropDownFormField);
    await this.expectElementToBeVisible(addTopicFormFieldInput);
    await this.typeInInputField(addTopicFormFieldInput, topicName);

    await this.expectElementToBeVisible(topicSelector);
    await this.clickOnElementWithSelectorAndText(topicSelector, topicName);

    await this.expectElementToBeVisible(openTopicDropdownButton);

    await this.waitForNetworkIdle(); // Wait for the topic to appear in the classroom before adding prerequisites.

    // Increased timeout to 60s because addTopicId makes an async API call that can take time.
    await this.page.waitForFunction(
      ({
        topicBoxSelector,
        topicNameSelector,
        expectedTopicName,
      }: {
        topicBoxSelector: string;
        topicNameSelector: string;
        expectedTopicName: string;
      }) => {
        const topicBoxElements = document.querySelectorAll(topicBoxSelector);
        for (const element of topicBoxElements) {
          const topicNameElement = element.querySelector(topicNameSelector);
          if (topicNameElement?.textContent?.trim() === expectedTopicName) {
            return true;
          }
        }
        return false;
      },
      {
        topicBoxSelector: classroomTopicBoxSelector,
        topicNameSelector: classroomTopicNameSelector,
        expectedTopicName: topicName,
      },
      {timeout: 60000}
    );

    for (const prerequisiteTopic of prerequisiteTopics) {
      await this.addPrerequisiteTopicForATopicInClassroom(
        topicName,
        prerequisiteTopic
      );
    }

    await this.clickOnElementWithSelector(saveClassroomButton);
    await this.expectElementToBeVisible(saveClassroomButton, false);

    showMessage(`Added ${topicName} topic to the ${classroomName} classroom.`);
  }

  /**
   * Assign a skill to a subtopic in the topic editor page.
   * @param {string} skillName The name of the skill to be assigned.
   * @param {string} subtopicName The name of the subtopic to which the skill will be assigned.
   * @param {string} topicName The name of the topic containing the subtopic.
   */
  async assignSkillToSubtopicInTopicEditor(
    skillName: string,
    subtopicName: string,
    topicName: string
  ): Promise<void> {
    await this.openTopicEditor(topicName);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(subtopicReassignHeader);
    }

    await this.expectElementToBeVisible('div.e2e-test-skill-item');
    await this.page.evaluate(
      ({
        skillName,
        topicName,
        editSkillItemSelector,
      }: {
        skillName: string;
        topicName: string;
        editSkillItemSelector: string;
      }) => {
        const skillItemDivs = Array.from(
          document.querySelectorAll('div.e2e-test-skill-item')
        );
        const element = skillItemDivs.find(
          el => el.textContent?.trim() === skillName
        ) as HTMLElement;
        if (element) {
          const assignSkillButton = element.querySelector(
            editSkillItemSelector
          ) as HTMLElement;
          assignSkillButton.click();
        } else {
          throw new Error(
            `Cannot find skill called "${skillName}" in ${topicName}.`
          );
        }
      },
      {skillName, topicName, editSkillItemSelector}
    );

    await this.expectElementToBeVisible(assignSubtopicButton);
    await this.clickOnElementWithText('Assign to Subtopic');

    await this.clickOnElementWithSelectorAndText(
      subtopicNameSelector,
      subtopicName
    );

    await this.expectElementToBeVisible(
      `${confirmSkillAssignationButton}:not([disabled])`
    );
    await this.clickOnElementWithSelector(confirmSkillAssignationButton);
    await this.expectElementToBeVisible(changeSubtopicAssignmentModal, false);
    await this.saveTopicDraft(topicName);
  }

  /**
   * Create a story, execute chapter creation for
   * the story, and then publish the story.
   * @param {string} storyTitle - The title of the story.
   * @param {string} storyUrlFragment - The URL fragment for the story.
   * @param {string} chapterTitle - The title of the chapter to be added to the story.
   * @param {string} explorationId - The ID of the exploration to be added to the chapter.
   * @param {string} topicName - The name of the topic to which the story will be added (optional).
   */
  async createAndPublishStoryWithChapter(
    storyTitle: string,
    storyUrlFragment: string,
    chapterTitle: string,
    explorationId: string,
    topicName?: string
  ): Promise<void> {
    if (topicName) {
      await this.openTopicEditor(topicName);
    }
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(mobileStoryDropdown);
    }
    await this.clickOnElementWithSelector(addStoryButton);
    await this.typeInInputField(storyTitleField, storyTitle);
    await this.expectElementToBeVisible(storyUrlFragmentField);
    await this.typeInInputField(storyUrlFragmentField, storyUrlFragment);
    await this.typeInInputField(
      storyDescriptionField,
      `Story creation description for ${storyTitle}.`
    );

    await this.clickOnElementWithSelector(storyPhotoBoxButton);
    await this.uploadFile(curriculumAdminThumbnailImage);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);

    await this.expectElementToBeVisible(photoUploadModal, false);
    await this.clickAndWaitForNavigation(createStoryButton, true);

    await this.expectElementToBeVisible(storyMetaTagInput);
    await this.page.focus(storyMetaTagInput);
    await this.typeInInputField(storyMetaTagInput, 'meta');
    await this.page.keyboard.press('Tab');

    await this.addChapter(chapterTitle, explorationId);

    await this.saveStoryDraft();
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(mobileSaveStoryChangesDropdown);
      await this.expectElementToBeVisible(mobilePublishStoryButton);
      await this.clickOnElementWithSelector(mobilePublishStoryButton);
    } else {
      await this.expectElementToBeVisible(
        `${publishStoryButton}:not([disabled])`
      );
      await this.clickOnElementWithSelector(publishStoryButton);
      await this.expectElementToBeVisible(unpublishStoryButton);
    }
  }

  /**
   * Creates and publishes a topic with a subtopic and skill.
   * @param {string} topicName - The name of the topic.
   * @param {string} subtopicName - The name of the subtopic.
   * @param {string} skillName - The name of the skill.
   */
  async createAndPublishTopic(
    topicName: string,
    subtopicName: string,
    skillName: string,
    isFirstTopic: boolean = false
  ): Promise<void> {
    await this.createTopic(
      topicName,
      topicName.toLowerCase().replace(/ /g, '-'),
      isFirstTopic
    );
    await this.createSubtopicForTopic(
      subtopicName,
      subtopicName.toLowerCase().replace(/ /g, '-'),
      topicName
    );

    await this.createSkillForTopic(skillName, topicName, false);
    await this.createQuestionsForSkill(skillName, 3);
    await this.assignSkillToSubtopicInTopicEditor(
      skillName,
      subtopicName,
      topicName
    );
    await this.addSkillToDiagnosticTest(skillName, topicName);

    await this.publishDraftTopic(topicName);
  }

  /**
   * Add any number of questions to a particular skill.
   * @param {string} skillName The name of the skill to which the questions will be added.
   * @param {number} questionCount The number of questions to be added.
   */
  async createQuestionsForSkill(
    skillName: string,
    questionCount: number
  ): Promise<void> {
    for (let i = 0; i < questionCount; i++) {
      await this.addBasicAlgebraQuestionToSkill(skillName);
    }
  }

  /**
   * Create a skill for a particular topic.
   * @param {string} description - The description of the skill to be created.
   * @param {string} topicName - The name of the topic for which the skill is
   * to be created.
   * @param {boolean} addWorkedExample - True if the skill should have a
   * WorkedExample, false otherwise.
   */
  async createSkillForTopic(
    description: string,
    topicName: string,
    addWorkedExample: boolean = false
  ): Promise<void> {
    await this.openTopicEditor(topicName);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(subtopicReassignHeader);
    }
    await this.expectElementToBeVisible(addSkillButton);
    await this.clickOnElementWithSelector(addSkillButton);
    await this.fillSkillInfoAndSubmit(
      description,
      `Review material text content for ${description}.`,
      addWorkedExample
    );
  }

  /**
   * Creates a skill from the skills tab of the topics and skills dashboard.
   * @param {string} skillName - The name of the skill.
   * @param {string} reviewMaterial - The review material of the skill.
   */
  async createSkillFromSkillsDashboard(
    skillName: string,
    reviewMaterial: string
  ): Promise<void> {
    const createSkillButton = this.isViewportAtMobileWidth()
      ? createNewSkillMobileButton
      : addNewSkillButton;
    await this.navigateToTopicsAndSkillsDashboardPageAsTopicManager();
    await this.clickOnElementWithSelector(skillsTab);
    await this.expectElementToBeVisible(createSkillButton);
    await this.clickOnElementWithSelector(createSkillButton);
    await this.fillSkillInfoAndSubmit(skillName, reviewMaterial);
    showMessage(`Skill ${skillName} is created.`);
  }

  /**
   * Deletes a story from the stories list of the topic that is open in the
   * topic editor.
   * @param {string} storyName - The title of the story to delete.
   */
  async deleteStory(storyName: string): Promise<void> {
    await this.expectStoriesListToContain(storyName);
    const storyRow = this.page
      .locator(storyRowSelector)
      .filter({has: this.page.getByText(storyName, {exact: true})});
    await storyRow.locator(deleteStoryButtonSelector).click();
    await this.clickOnElementWithText('Delete Story');
    await expect(storyRow).toHaveCount(0);
    showMessage(`Story ${storyName} is deleted.`);
  }

  /**
   * Discards all unsaved changes to the story that is open in the story
   * editor. Does nothing if there are no changes.
   */
  async discardStoryChanges(): Promise<void> {
    await this.waitForPageToFullyLoad();
    // The navbar has a copy of the discard menu for each tab and screen size.
    // The toggle is disabled when there are no changes.
    const discardToggle = this.page
      .locator(`${showDiscardOptionButtonSelector}:enabled`)
      .first();
    if ((await discardToggle.count()) === 0) {
      showMessage('There are no story changes to discard.');
      return;
    }

    // Dispatch the clicks on the elements themselves, since the navbar that
    // holds them can be hidden in mobile view.
    await discardToggle.dispatchEvent('click');
    await this.page
      .locator(discardStoryChangesButtonSelector)
      .first()
      .dispatchEvent('click');

    // The discard toggles are disabled once there are no unsaved changes.
    await expect(
      this.page.locator(`${showDiscardOptionButtonSelector}:enabled`)
    ).toHaveCount(0);
    showMessage('Story changes are discarded.');
  }

  /**
   * Edits the details of the chapter that is open in the chapter editor.
   * @param {string} chapterName - The new title of the chapter.
   * @param {string} description - The description of the chapter.
   * @param {string} outline - The outline of the chapter.
   * @param {string} thumbnailImage - The path of the new thumbnail image.
   */
  async editChapterDetails(
    chapterName: string,
    description: string,
    outline: string,
    thumbnailImage: string
  ): Promise<void> {
    // In mobile view, the cards of the chapter editor can be collapsed.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(chapterTitleField, true, 2000))
    ) {
      await this.page
        .locator(
          `${chapterEditorContainerSelector} ${mobileCollapsibleCardHeaderSelector}`
        )
        .first()
        .click();
    }
    await this.clearAllTextFrom(chapterTitleField);
    await this.typeInInputField(chapterTitleField, chapterName);
    await this.typeInInputField(chapterDescriptionField, description);

    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(chapterOutlineEditorContainer, true, 2000))
    ) {
      await this.clickOnElementWithSelector(chapterOutlineCardHeaderSelector);
    }
    await this.page
      .locator(`${chapterOutlineEditorContainer} ${richTextAreaField}`)
      .click();
    await this.page.keyboard.type(outline);
    await this.clickOnElementWithSelector(nodeOutlineSaveButton);

    await this.clickOnElementWithSelector(chapterThumbnailButton);
    await this.clickOnElementWithSelector(resetThumbnailButtonSelector);
    await this.uploadFile(thumbnailImage);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);
    await this.expectElementToBeVisible(uploadPhotoButton, false);
    showMessage(`Chapter details are updated for ${chapterName}.`);
  }

  /**
   * Edits the details of the story that is open in the story editor.
   * @param {string} title - The new title.
   * @param {string} description - The new description.
   * @param {string} metaTag - The new meta tag.
   * @param {string} urlFragment - The new URL fragment.
   */
  async editStoryDetails(
    title: string,
    description: string,
    metaTag: string,
    urlFragment: string
  ): Promise<void> {
    const fields: [string, string][] = [
      [storyTitleInStoryEditorSelector, title],
      [storyDescriptionInStoryEditorSelector, description],
      [storyMetaTagInput, metaTag],
      [storyUrlFragmentInStoryEditorSelector, urlFragment],
    ];
    for (const [selector, value] of fields) {
      await this.clearAllTextFrom(selector);
      await this.typeInInputField(selector, value);
      await this.expectElementValueToBe(selector, value);
    }
  }

  /**
   * Makes the given chapter the first chapter of the story that is open in
   * the story editor, by moving the first chapter down until the given
   * chapter is first. The first chapter is only updated when the chapter at
   * the top of the list is moved.
   * @param {string} chapterName - The chapter that should be first.
   */
  async ensureChapterIsInitial(chapterName: string): Promise<void> {
    // The chapter list is collapsed in mobile view.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(chapterTitleSelector, true, 2000))
    ) {
      await this.clickOnElementWithSelector(mobileChapterCollapsibleCard);
    }
    const chapterTitles = this.page.locator(chapterTitleSelector);
    await expect(chapterTitles.first()).toBeVisible();
    const getTitles = async (): Promise<string[]> =>
      (await chapterTitles.allTextContents()).map(title => title.trim());

    let titles = await getTitles();
    if (!titles.includes(chapterName)) {
      throw new Error(
        `Chapter "${chapterName}" not found. Chapters: ${titles.join(', ')}`
      );
    }

    for (let i = 0; i < titles.length && titles[0] !== chapterName; i++) {
      const firstChapterName = titles[0];
      const firstChapter = this.page.locator(draggableChapterSelector).filter({
        has: this.page
          .locator(chapterTitleSelector)
          .getByText(firstChapterName, {exact: true}),
      });
      await firstChapter.locator(chapterEditOptionsSelector).click();
      const moveDownButton = firstChapter.locator(
        moveChapterDownButtonSelector
      );
      const hasButton = await moveDownButton
        .waitFor({state: 'visible', timeout: 2000})
        .then(
          () => true,
          () => false
        );
      if (!hasButton) {
        throw new Error(
          `Cannot make "${chapterName}" the first chapter, because ` +
            `"${firstChapterName}" has no "Move Down" option.`
        );
      }
      await moveDownButton.click();
      await expect(chapterTitles.first()).not.toHaveText(firstChapterName);
      titles = await getTitles();
    }

    if (titles[0] !== chapterName) {
      throw new Error(
        `Failed to make "${chapterName}" the first chapter. ` +
          `Chapters: ${titles.join(', ')}`
      );
    }
    showMessage(`Chapter ${chapterName} is the first chapter.`);
  }

  /**
   * Expands a skills section of the chapter editor in mobile view. Does
   * nothing in desktop view, or if the section is already expanded.
   * @param {'Prerequisite Skills' | 'Acquired Skills'} header - The section.
   */
  async expandChapterSkillsSectionInMobile(
    header: 'Prerequisite Skills' | 'Acquired Skills'
  ): Promise<void> {
    if (!this.isViewportAtMobileWidth()) {
      return;
    }
    const section = header.replace(' ', '-').toLowerCase();
    const bodySelector = `.e2e-test-section-body-${section}`;
    if (await this.isElementVisible(bodySelector, true, 5000)) {
      return;
    }
    await this.clickOnElementWithSelector(
      `.e2e-test-section-header-${section}`
    );
    await this.expectElementToBeVisible(bodySelector);
  }

  /**
   * Checks whether an acquired skill is shown in the chapter editor.
   * @param {string} skillName - The name of the skill.
   * @param {boolean} visible - Whether the skill should be shown.
   */
  async expectAquiredSkillToBeVisible(
    skillName: string,
    visible: boolean = true
  ): Promise<void> {
    await this.expectElementToBeVisible(chapterEditorContainerSelector);
    await this.expandChapterSkillsSectionInMobile('Acquired Skills');
    const cardSelector = this.isViewportAtMobileWidth()
      ? acquiredSkillMobileCardSelector
      : acquiredSkillCardSelector;
    const skillCard = this.page.locator(cardSelector).filter({
      has: this.page.locator('a').getByText(skillName, {exact: true}),
    });

    if (visible) {
      await expect(skillCard.first()).toBeVisible();
    } else {
      await expect(skillCard).toHaveCount(0);
    }
    showMessage(
      `Acquired skill ${skillName} is ${visible ? '' : 'not '}shown.`
    );
  }

  /**
   * Checks the order of the chapters of the story that is open in the story
   * editor.
   * @param {string[]} expectedOrder - The chapter titles, in order.
   */
  async expectChaptersOrderToBe(expectedOrder: string[]): Promise<void> {
    // The chapter list is collapsed in mobile view.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(chapterTitleSelector, true, 2000))
    ) {
      await this.clickOnElementWithSelector(mobileChapterCollapsibleCard);
    }
    await expect(this.page.locator(chapterTitleSelector)).toHaveText(
      expectedOrder
    );
  }

  /**
   * Checks that the "new chapter" modal shows a warning that the
   * exploration is already used in the story.
   */
  async expectExplorationIdAlreadyExistWarning(): Promise<void> {
    await this.expectElementToBeVisible(explorationAlreadyInStorySelector);
    await expect(
      this.page.locator(explorationAlreadyInStorySelector)
    ).toHaveText('The given exploration already exists in the story.');
  }

  /**
   * Checks that the "new chapter" modal shows an error that starts with the
   * given text.
   * @param {string} errorText - The expected start of the error.
   */
  async expectNewChapterErrorSpan(errorText: string): Promise<void> {
    const escapedText = errorText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await expect(this.page.locator(newChapterErrorMessageSelector)).toHaveText(
      new RegExp(`^\\s*${escapedText}`)
    );
  }

  /**
   * Checks whether a prerequisite skill is shown in the chapter editor.
   * @param {string} skillName - The name of the skill.
   * @param {boolean} visible - Whether the skill should be shown.
   */
  async expectPrerequisiteSkillToBeVisible(
    skillName: string,
    visible: boolean = true
  ): Promise<void> {
    await this.expectElementToBeVisible(chapterEditorContainerSelector);
    await this.expandChapterSkillsSectionInMobile('Prerequisite Skills');
    const cardSelector = this.isViewportAtMobileWidth()
      ? prerequisiteSkillMobileCardSelector
      : prerequisiteSkillCardSelector;
    const skillCard = this.page.locator(cardSelector).filter({
      has: this.page.locator('a').getByText(skillName, {exact: true}),
    });

    if (visible) {
      await expect(skillCard.first()).toBeVisible();
    } else {
      await expect(skillCard).toHaveCount(0);
    }
    showMessage(
      `Prerequisite skill ${skillName} is ${visible ? '' : 'not '}shown.`
    );
  }

  /**
   * Checks that the preview card is visible, and optionally its title and
   * description.
   * @param {string} title - The expected title, if given.
   * @param {string} description - The expected description, if given.
   */
  async expectPreviewCardToBeVisible(
    title?: string,
    description?: string
  ): Promise<void> {
    await this.expectElementToBeVisible(chapterPreviewContainerSelector);
    if (title) {
      await this.expectTextContentToBe(thumbnailTitleSelector, title);
    }
    if (description) {
      await this.expectTextContentToBe(
        thumbnailDescriptionSelector,
        description
      );
    }
  }

  /**
   * Checks that the stories list of the topic that is open in the topic
   * editor is empty.
   */
  async expectStoriesListToBeEmpty(): Promise<void> {
    await this.expectElementToBeVisible(storyRowSelector, false);
  }

  /**
   * Checks whether a story is in the stories list of the topic that is open
   * in the topic editor.
   * @param {string} storyName - The title of the story.
   * @param {boolean} visible - Whether the story is expected to be listed.
   */
  async expectStoriesListToContain(
    storyName: string,
    visible: boolean = true
  ): Promise<void> {
    // The stories list is collapsed in mobile view.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(addStoryButton, true, 5000))
    ) {
      await this.clickOnElementWithSelector(mobileStoryDropdown);
    }

    const storyRow = this.page.locator(storyRowSelector).filter({
      has: this.page
        .locator(storyTitleInListSelector)
        .getByText(storyName, {exact: true}),
    });
    await expect(storyRow).toHaveCount(visible ? 1 : 0);
    showMessage(
      `Story ${storyName} is ${visible ? '' : 'not '}in the stories list.`
    );
  }

  /**
   * Checks that the warnings of the story editor contain a warning.
   * @param {string | RegExp} expectedWarning - The whole warning, or a
   *     pattern that it matches.
   */
  async expectWarningInIndicator(
    expectedWarning: string | RegExp
  ): Promise<void> {
    await expect(
      this.page.locator(warningIndicatorSelector).first()
    ).toBeAttached();
    // The warnings are listed while the mouse is over the indicator. Dispatch
    // the event on the element itself, since the navbar that holds it can be
    // hidden in mobile view.
    await this.page
      .locator(warningsIndicatorContainerSelector)
      .filter({has: this.page.locator(warningIndicatorSelector)})
      .first()
      .dispatchEvent('mouseover');

    const pattern =
      typeof expectedWarning === 'string'
        ? new RegExp(
            `^\\s*${expectedWarning.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`
          )
        : expectedWarning;
    await expect(
      this.page.locator(warningTextSelector).filter({hasText: pattern}).first()
    ).toBeAttached();
    showMessage(`The story editor shows the warning: ${expectedWarning}`);
  }

  /**
   * Inserts a worked example ("Type the number one" / "1") into the rich text
   * editor that is currently open.
   */
  async insertWorkedExampleInOpenRte(): Promise<void> {
    await this.clickOnElementWithSelector(insertWorkedExampleButton);
    await this.expectElementToBeVisible(editWorkedExampleModalQuestionRte);
    await this.clearAllTextFrom(editWorkedExampleModalQuestionRte);
    await this.typeInInputField(
      editWorkedExampleModalQuestionRte,
      'Type the number one'
    );
    await this.expectElementToBeVisible(editWorkedExampleModalAnswerRte);
    await this.clearAllTextFrom(editWorkedExampleModalAnswerRte);
    await this.waitForElementToStabilize(editWorkedExampleModalAnswerRte);
    await this.typeInInputField(editWorkedExampleModalAnswerRte, '1');
    await this.clickOnElementWithSelector(rteComponentSaveButton);
    await this.expectElementToBeVisible(rteComponentSaveButton, false);
  }

  /**
   * Creates a subtopic whose study guide has one initial section. This
   * requires the "show_restructured_study_guides" feature flag to be enabled,
   * since the heading and content fields only exist in that version of the
   * create subtopic modal. The topic draft is not saved.
   * @param {string} title - The title of the subtopic.
   * @param {string} urlFragment - The url fragment of the subtopic.
   * @param {string} heading - The heading of the first study guide section.
   * @param {string} content - The content of the first study guide section.
   * @param {string} topicName - The name of the topic the subtopic belongs to.
   * @param {boolean} addWorkedExample - Whether to add a worked example to the
   * first section.
   */
  async createSubtopicWithStudyGuideForTopic(
    title: string,
    urlFragment: string,
    heading: string,
    content: string,
    topicName: string,
    addWorkedExample: boolean = false
  ): Promise<void> {
    await this.openTopicEditor(topicName);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(subtopicReassignHeader);
    }
    await this.clickOnElementWithSelector(addSubtopicButton);
    await this.typeInInputField(subtopicTitleField, title);
    await this.expectElementToBeVisible(subtopicUrlFragmentField);
    await this.typeInInputField(subtopicUrlFragmentField, urlFragment);

    await this.expectElementToBeVisible(subtopicStudyGuideHeadingField);
    await this.typeInInputField(subtopicStudyGuideHeadingField, heading);
    await this.clickOnElementWithSelector(subtopicStudyGuideContentField);
    await this.expectElementToBeVisible(richTextAreaField);
    await this.typeInInputField(richTextAreaField, content);
    if (addWorkedExample) {
      await this.insertWorkedExampleInOpenRte();
    }

    await this.clickOnElementWithSelector(subtopicPhotoBoxButton);
    await this.expectElementToBeVisible(photoUploadModal);
    await this.uploadFile(curriculumAdminThumbnailImage);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);
    await this.expectElementToBeVisible(photoUploadModal, false);

    await this.clickOnElementWithSelector(createSubtopicButton);
    await this.expectElementToBeVisible(modalDiv, false);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(showStudyGuideSectionsList);
    }
    await this.expectElementToBeVisible(studyGuideSectionTileSelector(0));
    showMessage(`Subtopic ${title} with a study guide is created.`);
  }

  /**
   * Adds a section to the study guide of the subtopic that is currently open
   * in the subtopic editor.
   * @param {string} sectionHeading - The heading of the new section.
   * @param {string} sectionContent - The content of the new section.
   * @param {number} currentNumberOfSections - How many sections the study
   * guide has before this one is added.
   */
  async addSubtopicStudyGuideSection(
    sectionHeading: string,
    sectionContent: string,
    currentNumberOfSections: number
  ): Promise<void> {
    await this.clickOnElementWithSelector(addStudyGuideSectionButton);
    await this.expectElementToBeVisible(addStudyGuideSectionModalHeading);
    await this.typeInInputField(
      addStudyGuideSectionModalHeading,
      sectionHeading
    );
    await this.clickOnElementWithSelector(addStudyGuideSectionModalContent);
    await this.expectElementToBeVisible(richTextAreaField);
    await this.typeInInputField(richTextAreaField, sectionContent);
    await this.clickOnElementWithSelector(addStudyGuideSectionModalSaveButton);
    await this.expectElementToBeVisible(
      addStudyGuideSectionModalSaveButton,
      false
    );

    // Section tiles are 0-indexed, so the new section's index equals the
    // number of sections that existed before it.
    const newSectionTile = studyGuideSectionTileSelector(
      currentNumberOfSections
    );
    if (!(await this.isElementVisible(newSectionTile))) {
      throw new Error(
        `Study guide section "${sectionHeading}" was not added. Expected ` +
          `${newSectionTile} to be visible after saving the new section.`
      );
    }
    showMessage(`Study guide section ${sectionHeading} is added.`);
  }

  /**
   * Create a subtopic as a curriculum admin.
   * @param {string} title - The title of the Subtopic.
   * @param {string} urlFragment - The url fragment of the Subtopic.
   * @param {string} topicName - The name of the Topic which storing the new Subtopic.
   */
  async createSubtopicForTopic(
    title: string,
    urlFragment: string,
    topicName: string
  ): Promise<void> {
    await this.openTopicEditor(topicName);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(subtopicReassignHeader);
    }
    await this.clickOnElementWithSelector(addSubtopicButton);
    await this.typeInInputField(subtopicTitleField, title);
    await this.expectElementToBeVisible(subtopicUrlFragmentField);
    await this.typeInInputField(subtopicUrlFragmentField, urlFragment);

    await this.clickOnElementWithSelector(subtopicDescriptionEditorToggle);
    await this.expectElementToBeVisible(richTextAreaField);
    await this.typeInInputField(
      richTextAreaField,
      `Subtopic creation description text for ${title}`
    );

    await this.clickOnElementWithSelector(subtopicPhotoBoxButton);
    await this.expectElementToBeVisible(photoUploadModal);
    await this.uploadFile(curriculumAdminThumbnailImage);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);

    await this.expectElementToBeVisible(photoUploadModal, false);
    await this.clickOnElementWithSelector(createSubtopicButton);
    await this.saveTopicDraft(topicName);
    showMessage(`Subtopic ${title} is created.`);
  }

  /**
   * Create a topic in the topics-and-skills dashboard.
   * @param {string} name - The name of the topic.
   * @param {string} urlFragment - The URL fragment for the topic.
   * @returns {Promise<string>} - A promise that resolves to the ID of the created topic.
   */
  async createTopic(
    name: string,
    urlFragment: string,
    isFirstTopic: boolean = false
  ): Promise<string> {
    await this.navigateToTopicsAndSkillsDashboardPageAsTopicManager();
    let TopicSelectorElement = null;
    if (!isFirstTopic) {
      TopicSelectorElement = await this.expectElementToBeAttachedInDOM(
        desktopTopicSelector,
        this.page,
        10000
      );
    }

    if (!TopicSelectorElement || !this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(createNewTopicButton);
    } else {
      await this.clickOnElementWithSelector(createNewTopicMobileButton);
    }

    await this.typeInInputField(topicNameField, name);
    await this.expectElementToBeVisible(topicUrlFragmentField);
    await this.typeInInputField(topicUrlFragmentField, urlFragment);
    await this.typeInInputField(topicWebFragmentField, name);
    await this.typeInInputField(
      topicDescriptionField,
      `Topic creation description test for ${name}.`
    );

    await this.clickOnElementWithSelector(photoBoxButton);
    await this.expectElementToBeVisible(photoUploadModal);
    await this.uploadFile(curriculumAdminThumbnailImage);
    await this.expectElementToBeVisible(`${uploadPhotoButton}:not([disabled])`);
    await this.clickOnElementWithSelector(uploadPhotoButton);
    await this.expectElementToBeVisible(photoUploadModal, false);
    await this.clickOnElementWithSelector(createTopicButton);

    await this.expectElementToBeAttachedInDOM('.e2e-test-topics-table');
    await this.openTopicEditor(name);
    await this.expectElementToBeVisible(topicMetaTagInput);
    await this.page.focus(topicMetaTagInput);
    await this.typeInInputField(topicMetaTagInput, 'meta');
    await this.page.keyboard.press('Tab');
    await this.saveTopicDraft(name);
    const topicUrl = this.page.url();
    let topicId = topicUrl
      .replace(/^.*\/topic_editor\//, '')
      .replace(/#\/.*/, '');

    return topicId;
  }

  /**
   * Function for opening the classroom tile in edit mode.
   * @param {string} classroomName - The name of the classroom to be edited.
   */
  async editClassroom(classroomName: string): Promise<void> {
    await this.navigateToClassroomAdminPage();
    await this.expectElementToBeVisible(classroomTileSelector);
    const classroomTiles = await this.page.$$(classroomTileSelector);

    if (classroomTiles.length === 0) {
      throw new Error('No classrooms are present.');
    }

    let foundClassroom = false;

    for (let i = 0; i < classroomTiles.length; i++) {
      const currentClassroomName = await classroomTiles[i].$eval(
        classroomTileNameSpan,
        element => (element as HTMLSpanElement).innerText.trim()
      );

      if (currentClassroomName === classroomName) {
        await this.clickOnElement(classroomTiles[i]);
        await this.expectElementToBeVisible(editClassroomConfigButton);
        await this.clickOnElementWithSelector(editClassroomConfigButton);
        await this.expectElementToBeVisible(closeClassroomConfigButton);

        foundClassroom = true;
        break;
      }
    }

    if (!foundClassroom) {
      throw new Error(`${classroomName} classroom does not exist.`);
    }
  }

  /**
   * Checks if the classroom contains a topic with the given name.
   * @param {string} topicName The name of the topic to check for.
   * @returns {Promise<ElementHandle<Element>>} A promise that resolves to the ElementHandle
   * of the topic box if found, or throws an error if not found.
   */
  async expectClassroomToContainTopic(
    topicName: string
  ): Promise<ElementHandle<Element>> {
    await this.expectElementToBeVisible(classroomTopicBoxSelector);

    const topicBoxElements = await this.page.$$(classroomTopicBoxSelector);
    let topicBoxElement: ElementHandle<Element> | null = null;

    for (const element of topicBoxElements) {
      const topicBoxElementText = await element.$eval(
        classroomTopicNameSelector,
        element => element.textContent?.trim()
      );
      if (topicBoxElementText === topicName) {
        topicBoxElement = element;
        break;
      }
    }

    if (!topicBoxElement) {
      throw new Error(`Topic ${topicName} not found in classroom.`);
    }

    return topicBoxElement;
  }

  /**
   * Fills the skill info and submits the form.
   * @param {string} skillName The name of the skill.
   * @param {string} reviewMaterial The review material text content.
   * @param {boolean} addWorkedExample Whether to add a worked example.
   */
  async fillSkillInfoAndSubmit(
    skillName: string,
    reviewMaterial: string,
    addWorkedExample: boolean = false
  ): Promise<void> {
    await this.typeInInputField(skillDescriptionField, skillName);
    await this.expectElementToBeVisible(skillReviewMaterialHeader);
    await this.clickOnElementWithSelector(skillReviewMaterialHeader);
    await this.clickOnElementWithSelector(richTextAreaField);
    await this.typeInInputField(richTextAreaField, reviewMaterial);
    if (addWorkedExample) {
      await this.insertWorkedExampleInOpenRte();
    }
    await this.expectElementToBeVisible(
      `${confirmSkillCreationButton}:not([disabled])`
    );
    await this.clickOnElementWithSelector(confirmSkillCreationButton);
    await this.waitForNetworkIdle();
    await this.expectElementToBeVisible(confirmSkillCreationButton, false);
    await this.page.bringToFront();
  }

  /**
   * Function for navigating to the classroom admin page.
   */
  async navigateToClassroomAdminPage(): Promise<void> {
    await this.page.bringToFront();
    await this.waitForNetworkIdle();
    await this.goto(classroomAdminUrl);
  }

  /**
   * Navigate to the question editor tab present in the skills tab.
   */
  async navigateToSkillQuestionEditorTab(): Promise<void> {
    const isMobileWidth = this.isViewportAtMobileWidth();
    const skillQuestionTab = isMobileWidth
      ? mobileSkillQuestionTab
      : desktopSkillQuestionTab;

    if (isMobileWidth) {
      await this.page.waitForFunction(() =>
        window.location.href.includes('skill_editor')
      );
      const currentUrl = new URL(this.page.url());
      const hashParts = currentUrl.hash.split('/');

      if (hashParts.length > 1) {
        hashParts[1] = 'questions';
      } else {
        hashParts.push('questions');
      }
      currentUrl.hash = hashParts.join('/');
      await this.goto(currentUrl.toString());
      // Changing only the URL hash triggers a same-document navigation in
      // the browser (no reload, no re-run of the app's bootstrap code),
      // so the app never re-evaluates the hash to switch tabs. A full
      // reload is required to force the app to re-initialize and pick up
      // the 'questions' tab from the updated hash.
      await this.reloadPage();
    } else {
      await this.expectElementToBeVisible(skillQuestionTab);
      await this.clickAndWaitForNavigation(skillQuestionTab, true);
    }
    await this.expectElementToBeVisible(addQuestionButton);
  }

  /**
   * Navigate to the topic and skills dashboard page.
   */
  async navigateToTopicsAndSkillsDashboardPageAsTopicManager(): Promise<void> {
    const navigationUtils = new NavigationUtils(this);
    await navigationUtils.navigateToTopicsAndSkillsDashboardPage();
  }

  /**
   * Opens a chapter in the chapter editor.
   * @param {string} chapterName - The name of the chapter.
   * @param {string} storyName - If given, opens this story first.
   * @param {string} topicName - If given, opens this topic first.
   */
  async openChapterEditor(
    chapterName: string,
    storyName?: string,
    topicName?: string
  ): Promise<void> {
    if (storyName) {
      await this.openStoryEditor(storyName, topicName);
    }

    // The chapter list is collapsed in mobile view.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(chapterTitleSelector, true, 2000))
    ) {
      await this.clickOnElementWithSelector(mobileChapterCollapsibleCard);
    }
    const chapterTitle = this.page
      .locator(chapterTitleSelector)
      .getByText(chapterName, {exact: true});
    await chapterTitle.scrollIntoViewIfNeeded();
    await chapterTitle.click();
    await this.expectElementToBeVisible(chapterEditorContainerSelector);

    // In mobile view, collapse the chapter editor's cards, so that the
    // elements below them can be reached.
    if (this.isViewportAtMobileWidth()) {
      const cardHeaders = this.page.locator(
        mobileCollapsibleCardHeaderSelector
      );
      if ((await cardHeaders.count()) < 5) {
        throw new Error('Not enough collapsible card headers found.');
      }
      for (const index of [4, 3, 2, 1]) {
        await cardHeaders.nth(index).click();
      }
    }
    showMessage(`Chapter ${chapterName} is opened in the chapter editor.`);
  }

  /**
   * Open the skill editor page for a skill.
   * @param {string} skillName - The name of the skill to be opened in the editor.
   */
  async openSkillEditor(skillName: string): Promise<void> {
    const skillSelector = this.isViewportAtMobileWidth()
      ? mobileSkillSelector
      : desktopSkillSelector;
    await this.page.bringToFront();
    await this.navigateToTopicsAndSkillsDashboardPageAsTopicManager();
    await this.clickOnElementWithSelector(skillsTab);
    await this.expectElementToBeVisible(skillSelector);
    await this.clickOnElementWithSelectorAndText(skillSelector, skillName);
    await this.expectElementToBeVisible(skillEditorCollapsibleCard);

    expect(this.page.url()).toContain('/skill_editor/');
  }

  /**
   * Opens a story in the story editor.
   * @param {string} storyName - The title of the story.
   * @param {string} topicName - If given, opens this topic first. Otherwise,
   *     the topic must already be open in the topic editor.
   */
  async openStoryEditor(storyName: string, topicName?: string): Promise<void> {
    if (topicName) {
      await this.openTopicEditor(topicName);
    }

    // The stories list is collapsed in mobile view.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(storyTitleInListSelector, true, 2000))
    ) {
      await this.clickOnElementWithSelector(mobileStoryDropdown);
    }
    const storyTitle = this.page
      .locator(storyTitleInListSelector)
      .getByText(storyName, {exact: true});
    await Promise.all([
      this.page.waitForURL(/\/story_editor\//),
      storyTitle.click(),
    ]);
    await this.expectElementToBeVisible(storyEditorContainerSelector);
    showMessage(`Story ${storyName} is opened in the story editor.`);
  }

  /**
   * Open the topic editor page for a topic.
   * @param {string} topicName - The name of the topic to be opened in the editor.
   */
  async openTopicEditor(topicName: string): Promise<void> {
    const topicNameSelector = this.isViewportAtMobileWidth()
      ? mobileTopicSelector
      : desktopTopicSelector;
    await this.navigateToTopicsAndSkillsDashboardPageAsTopicManager();
    await this.clickOnElementWithSelector(topicsTab);
    await this.expectElementToBeVisible(topicNameSelector);

    await Promise.all([
      this.clickOnElementWithSelectorAndText(topicNameSelector, topicName),
      this.page.waitForNavigation(),
    ]);

    expect(this.page.url()).toContain('/topic_editor/');
  }

  /**
   * Opens the preview of the chapter that is open in the chapter editor.
   */
  async previewChapterCard(): Promise<void> {
    await this.clickOnElementWithSelector(showChapterPreviewButton);
    await this.expectElementToBeVisible(chapterPreviewContainerSelector);
  }

  /**
   * Publishes a topic draft.
   * @param {string} topicName - Optional. If not provided, the topic editor will be opened.
   */
  async publishDraftTopic(topicName: string): Promise<void> {
    await this.openTopicEditor(topicName);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(mobileOptionsSelector);
      await this.clickOnElementWithSelector(mobileSaveTopicDropdown);
      await this.expectElementToBeVisible(mobilePublishTopicButton);
      await this.clickOnElementWithSelector(mobilePublishTopicButton);
      await this.expectElementToBeVisible(mobilePublishTopicButton, false);
    } else {
      await this.clickOnElementWithSelector(publishTopicButton);

      await this.expectElementToBeVisible(publishTopicButton, false);
    }
  }

  /**
   * Publish a story.
   */
  async publishStoryDraft(): Promise<void> {
    if (this.isViewportAtMobileWidth()) {
      await this.expectElementToBeVisible(mobileSaveStoryChangesDropdown);
      await this.clickOnElementWithSelector(mobileSaveStoryChangesDropdown);
      await this.expectElementToBeVisible(mobilePublishStoryButton);
      await this.clickOnElementWithSelector(mobilePublishStoryButton);

      await this.page.waitForFunction((selector: string) => {
        const element = document.querySelector(selector);
        return element?.textContent?.trim() === 'Unpublish Story';
      }, mobilePublishStoryButton);
    } else {
      await this.expectElementToBeVisible(
        `${publishStoryButton}:not([disabled])`
      );
      await this.clickOnElementWithSelector(publishStoryButton);
      await this.expectElementToBeVisible(unpublishStoryButton);
    }
  }

  /**
   * Removes an acquired skill from the chapter that is open in the chapter
   * editor.
   * @param {string} skillName - The name of the skill to remove.
   */
  async removeAcquiredSkill(skillName: string): Promise<void> {
    await this.expectElementToBeVisible(chapterEditorContainerSelector);
    await this.expandChapterSkillsSectionInMobile('Acquired Skills');
    const cardSelector = this.isViewportAtMobileWidth()
      ? acquiredSkillMobileCardSelector
      : acquiredSkillCardSelector;
    const skillCard = this.page.locator(cardSelector).filter({
      has: this.page.locator('a').getByText(skillName, {exact: true}),
    });
    await expect(skillCard.first()).toBeAttached();

    // The first click on the remove icon is sometimes ignored, so click again
    // until the skill is gone.
    await expect(async () => {
      if ((await skillCard.count()) > 0) {
        await skillCard
          .first()
          .locator(removeAcquiredSkillButtonSelector)
          .dispatchEvent('click');
      }
      await expect(skillCard).toHaveCount(0, {timeout: 5000});
    }).toPass({timeout: 20000});
    showMessage(`Acquired skill ${skillName} is removed.`);
  }

  /**
   * Removes a prerequisite skill from the chapter that is open in the chapter
   * editor.
   * @param {string} skillName - The name of the skill to remove.
   */
  async removePrerequisiteSkillFromChapter(skillName: string): Promise<void> {
    await this.expectElementToBeVisible(chapterEditorContainerSelector);
    await this.expandChapterSkillsSectionInMobile('Prerequisite Skills');
    const cardSelector = this.isViewportAtMobileWidth()
      ? prerequisiteSkillMobileCardSelector
      : prerequisiteSkillCardSelector;
    const skillCard = this.page.locator(cardSelector).filter({
      has: this.page.locator('a').getByText(skillName, {exact: true}),
    });
    await expect(skillCard.first()).toBeAttached();

    // The first click on the remove icon is sometimes ignored, so click again
    // until the skill is gone.
    await expect(async () => {
      if ((await skillCard.count()) > 0) {
        await skillCard
          .first()
          .locator(removePrerequisiteSkillButtonSelector)
          .dispatchEvent('click');
      }
      await expect(skillCard).toHaveCount(0, {timeout: 5000});
    }).toPass({timeout: 20000});
    showMessage(`Prerequisite skill ${skillName} is removed.`);
  }

  /**
   * Moves a chapter of the story that is open in the story editor, so that
   * it comes just before another chapter.
   * @param {string} chapterName - The chapter to move.
   * @param {string} targetChapterName - The chapter it should come before.
   */
  async reorderChapters(
    chapterName: string,
    targetChapterName: string
  ): Promise<void> {
    // The chapter list is collapsed in mobile view.
    if (
      this.isViewportAtMobileWidth() &&
      !(await this.isElementVisible(chapterTitleSelector, true, 2000))
    ) {
      await this.clickOnElementWithSelector(mobileChapterCollapsibleCard);
    }
    await this.expectElementToBeVisible(chapterTitleSelector);

    const titles = (
      await this.page.locator(chapterTitleSelector).allTextContents()
    ).map(title => title.trim());
    const fromIndex = titles.indexOf(chapterName);
    const targetIndex = titles.indexOf(targetChapterName);
    if (fromIndex === -1 || targetIndex === -1) {
      throw new Error(
        `Chapter "${chapterName}" or "${targetChapterName}" not found. ` +
          `Chapters: ${titles.join(', ')}`
      );
    }
    const toIndex = fromIndex < targetIndex ? targetIndex - 1 : targetIndex;
    const expectedOrder = titles.filter(title => title !== chapterName);
    expectedOrder.splice(toIndex, 0, chapterName);

    const chapterContainer = (name: string): Locator =>
      this.page.locator(draggableChapterSelector).filter({
        has: this.page
          .locator(chapterTitleSelector)
          .getByText(name, {exact: true}),
      });

    // Use the "Move Up/Down" options of the chapter's menu, if the chapter
    // list has them. The simple chapter list (shown when the serial chapter
    // feature is off) only supports drag and drop.
    const moveButton =
      fromIndex > toIndex
        ? moveChapterUpButtonSelector
        : moveChapterDownButtonSelector;
    let movedWithButtons = true;
    for (let i = 0; i < Math.abs(fromIndex - toIndex); i++) {
      const chapter = chapterContainer(chapterName);
      await chapter.locator(chapterEditOptionsSelector).click();
      const button = chapter.locator(moveButton);
      const hasButton = await button
        .waitFor({state: 'visible', timeout: 2000})
        .then(
          () => true,
          () => false
        );
      if (!hasButton) {
        await this.page.keyboard.press('Escape');
        movedWithButtons = false;
        break;
      }
      await button.click();
    }

    if (!movedWithButtons) {
      const source = chapterContainer(chapterName);
      const target = chapterContainer(targetChapterName);
      await source.scrollIntoViewIfNeeded();
      const sourceBox = await source.boundingBox();
      const targetBox = await target.boundingBox();
      if (!sourceBox || !targetBox) {
        throw new Error('Could not find the chapters to drag and drop.');
      }
      const sourceX = sourceBox.x + sourceBox.width / 2;
      const sourceY = sourceBox.y + sourceBox.height / 2;
      // Move in small steps, so that the CDK drag starts and follows along.
      await this.page.mouse.move(sourceX, sourceY);
      await this.page.mouse.down();
      await this.page.mouse.move(sourceX, sourceY - 30, {steps: 8});
      await this.page.mouse.move(
        targetBox.x + targetBox.width / 2,
        targetBox.y + targetBox.height / 4,
        {steps: 30}
      );
      await this.page.mouse.up();
    }

    await expect(this.page.locator(chapterTitleSelector)).toHaveText(
      expectedOrder
    );
    showMessage(`Chapter ${chapterName} is moved before ${targetChapterName}.`);
  }

  /**
   * Save a story.
   */
  async saveStoryDraft(): Promise<void> {
    if (this.isViewportAtMobileWidth()) {
      const isMobileSaveButtonVisible = await this.isElementVisible(
        mobileSaveStoryChangesButton
      );
      if (!isMobileSaveButtonVisible) {
        await this.clickOnElementWithSelector(mobileOptionsSelector);
      }
      await this.expectElementToBeVisible(mobileSaveStoryChangesButton);
      await this.clickOnElementWithSelector(mobileSaveStoryChangesButton);
    } else {
      await this.expectElementToBeVisible(saveStoryButton);
      await this.clickOnElementWithSelector(saveStoryButton);
    }
    await this.typeInInputField(
      saveChangesMessageInput,
      'Test saving story as curriculum admin.'
    );
    await this.expectElementToBeVisible(
      `${closeSaveModalButton}:not([disabled])`
    );
    await this.clickOnElementWithSelector(closeSaveModalButton);
    await this.expectElementToBeVisible(modalDiv, false);
  }

  /**
   * Save a topic as a curriculum admin.
   * @param {string} topicName - The name of the Topic whose draft is to be saved.
   */
  async saveTopicDraft(topicName?: string): Promise<void> {
    await this.expectElementToBeVisible(modalDiv, false);
    if (this.isViewportAtMobileWidth()) {
      await this.clickOnElementWithSelector(mobileOptionsSelector);
      await this.clickOnElementWithSelector(mobileSaveTopicButton);
      await this.expectElementToBeVisible('oppia-topic-editor-save-modal');
      await this.typeInInputField(
        saveChangesMessageInput,
        'Test saving topic as curriculum admin.'
      );
      await this.expectElementToBeVisible(
        `${closeSaveModalButton}:not([disabled])`
      );
      await this.clickOnElementWithSelector(closeSaveModalButton);
      await this.expectElementToBeVisible(
        'oppia-topic-editor-save-modal',
        false
      );
      if (topicName) {
        await this.openTopicEditor(topicName);
      }
    } else {
      await this.clickOnElementWithSelector(saveTopicButton);

      await this.expectElementToBeVisible(modalDiv);
      await this.typeInInputField(
        saveChangesMessageInput,
        'Test saving topic as curriculum admin.'
      );
      await this.expectElementToBeVisible(
        `${closeSaveModalButton}:not([disabled])`
      );
      await this.clickOnElementWithSelector(closeSaveModalButton);
      await this.expectElementToBeVisible(modalDiv, false);
    }
  }

  /**
   * Searches for a skill in the skill selector modal, selects it and
   * confirms.
   * @param {string} skillName - The name of the skill to select.
   */
  async selectSkillInSkillSelectorModal(skillName: string): Promise<void> {
    await this.expectElementToBeVisible(skillNameInputSelector);
    await this.typeInInputField(skillNameInputSelector, skillName);
    const skillOption = this.page
      .locator(skillSelectionItemSelector)
      .filter({has: this.page.getByText(skillName, {exact: true})})
      .first();
    await skillOption.locator(radioContainerSelector).click();
    await this.clickOnElementWithSelector(confirmSkillSelectionButtonSelector);
    await this.expectElementToBeVisible(
      confirmSkillSelectionButtonSelector,
      false
    );
    showMessage(`Skill ${skillName} is selected in the skill selector.`);
  }

  /**
   * Toggles the "Show practice tab to learners" in Topic Editor.
   */
  async togglePracticeTabCheckbox(): Promise<void> {
    if (this.isViewportAtMobileWidth()) {
      await this.expectElementToBeVisible(subtopicExpandHeaderSelector);
      await this.clickOnElementWithSelector(subtopicExpandHeaderSelector);
    }
    try {
      await this.clickOnElementWithSelector(practiceTabToggle);

      await this.page.waitForFunction(
        (selector: string) => {
          const element = document.querySelector(selector);
          return (element as HTMLInputElement).checked === true;
        },
        practiceTabToggle,
        {timeout: 60000}
      );
    } catch (error) {
      console.error(error instanceof Error ? error.stack : error);
      throw error;
    }
  }
}
export let TopicManagerFactory = (page: Page): TopicManager => {
  return new TopicManager(page);
};
